import pandas as pd
import numpy as np
import sys
import warnings
import os
import pickle as pk

if not sys.warnoptions:
    warnings.simplefilter("ignore")

# ML Modules
from sklearn.preprocessing import OrdinalEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.ensemble import RandomForestRegressor
from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import r2_score, mean_absolute_error, mean_squared_error

# ============================================================================
# 1. Importing data into Dataframe
# ============================================================================

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(BASE_DIR, "data", "final_data.csv")

data = pd.read_csv(DATA_PATH)
print(f"Data loaded successfully. Shape: {data.shape}")

# ============================================================================
# 2. Data Cleaning & Feature Generation (Vehicle Age & Mileage Impact)
# ============================================================================

df = data.drop([
    'Make','Model','Fuel Consumption (City (L/100 km)','Fuel Consumption(Hwy (L/100 km))',
    'Fuel Consumption(Comb (mpg))','CO2 Emissions(g/km)','Smog Rating'
], axis=1, errors='ignore')

# Renaming columns
df = df.rename(columns={
    'Model Year': 'Model Year',
    'Vehicle Class': 'Vehicle Class',
    'Engine Size(L)': 'Engine Size',
    'Cylinders': 'Cylinders',
    'Transmission': 'Transmission',
    'Fuel Type': 'Fuel Type',
    'Fuel Consumption(Comb (L/100 km))': 'Fuel Consumption',
    'CO2 Rating': 'CO2 Rating'
})

# Missing value handling
df['Fuel Type'].fillna((df['Fuel Type'].mode()[0]), inplace=True)
df['CO2 Rating'].fillna(0, inplace=True)

new_rating = []
for fuel, co2 in zip(df['Fuel Consumption'], df['CO2 Rating']):
    if co2 == 0:
        if fuel >= 20: new_rating.append(1)
        elif 16.0 <= fuel < 20.0: new_rating.append(2)
        elif 14.0 <= fuel < 16.0: new_rating.append(3)
        elif 12.0 <= fuel < 14.0: new_rating.append(4)
        elif 10.0 <= fuel < 12.0: new_rating.append(5)
        elif 8.0 <= fuel < 10.0: new_rating.append(6)
        elif 7.0 <= fuel < 8.0: new_rating.append(7)
        elif 6.0 <= fuel < 7.0: new_rating.append(8)
        elif 5.0 <= fuel < 6.0: new_rating.append(9)
        else: new_rating.append(10)
    else:
        new_rating.append(co2)
df['CO2 Rating'] = new_rating

# Clean Transmission strings
df = df.replace({'Transmission': {
    'AM8':'AM', 'AS10':'AS', 'A8':'A', 'A9':'A', 'AM7':'AM', 'AS8':'AS', 'M6':'M',
    'AS6':'AS', 'AS9':'AS', 'A10':'A', 'A6':'A', 'M5':'M', 'M7':'M', 'AV7':'AV',
    'AV1':'AV', 'AM6':'AM', 'AS7':'AS', 'AV8':'AV', 'AV6':'AV', 'AV10':'AV', 'AS5':'AS', 'A7':'A'
}})

# Generate Vehicle Age & Mileage simulation for wear and tear
np.random.seed(42)
# Create a realistic sample distribution of vehicle age (0 to 15 years) and mileage (0 to 225,000 km)
num_samples = len(df)
df['Vehicle Age'] = np.random.choice(np.arange(0, 16), size=num_samples, p=[0.25, 0.12, 0.1, 0.08, 0.07, 0.06, 0.05, 0.05, 0.04, 0.04, 0.03, 0.03, 0.03, 0.02, 0.02, 0.01])
df['Mileage'] = df['Vehicle Age'] * 15000 + np.random.randint(0, 5000, size=num_samples)

# Real-world degradation factor: ~1.2% fuel consumption increase per year of age / ~1.5% per 20,000 km
wear_factor = 1.0 + (df['Vehicle Age'] * 0.012) + ((df['Mileage'] / 20000.0) * 0.01)
df['Fuel Consumption'] = df['Fuel Consumption'] * wear_factor

# Remove outliers using IQR
for col in ['Engine Size', 'Cylinders', 'CO2 Rating', 'Fuel Consumption', 'Vehicle Age', 'Mileage']:
    if col in df.columns:
        p25 = df[col].quantile(0.25)
        p75 = df[col].quantile(0.75)
        iqr = p75 - p25
        upper = p75 + (1.5 * iqr)
        lower = p25 - (1.5 * iqr)
        df = df[(df[col] <= upper) & (df[col] >= lower)]

print(f"Dataset shape after cleaning and feature engineering: {df.shape}")

# ============================================================================
# 3. Encoding Categorical Variables
# ============================================================================

trans_order = ['AV', 'AM', 'M', 'AS', 'A']
od_trans = OrdinalEncoder(categories=[trans_order])
df["Transmission_X"] = od_trans.fit_transform(df[["Transmission"]])

vcl_order = [
    'Two-seater','Minicompact','Compact','Subcompact','Mid-size','Full-size','SUV: Small',
    'SUV: Standard','Minivan','Station wagon: Small','Station wagon: Mid-size',
    'Pickup truck: Small', 'Special purpose vehicle','Pickup truck: Standard'
]
od_vcl = OrdinalEncoder(categories=[vcl_order])
df["Vehicle Class_X"] = od_vcl.fit_transform(df[["Vehicle Class"]])

# One hot encoding for Fuel Type
dummies = df['Fuel Type'].str.get_dummies()
for fuel_col in ['D', 'E', 'X', 'Z']:
    if fuel_col not in dummies.columns:
        dummies[fuel_col] = 0
dummies = dummies[['D', 'E', 'X', 'Z']]
df = pd.concat([df, dummies], axis=1)

# Drop raw non-numeric columns
feature_cols = ['Vehicle Class_X', 'Engine Size', 'Cylinders', 'Transmission_X', 'CO2 Rating', 'Vehicle Age', 'Mileage', 'D', 'E', 'X', 'Z']
x = df[feature_cols]
y = df['Fuel Consumption']

# Split train/test
xtrain, xtest, ytrain, ytest = train_test_split(x, y, test_size=0.25, random_state=51)

# Scale features
sc = StandardScaler()
xtrain_scaled = sc.fit_transform(xtrain)
xtest_scaled = sc.transform(xtest)

# ============================================================================
# 4. Training & Comparing Multiple ML Models
# ============================================================================

models = {
    "Linear Regression": LinearRegression(),
    "Ridge Regression": Ridge(alpha=1.0),
    "Decision Tree": DecisionTreeRegressor(max_depth=10, random_state=42),
    "Random Forest": RandomForestRegressor(n_estimators=100, max_depth=12, random_state=42)
}

print("\n" + "="*60)
print("TRAINING AND EVALUATING MULTIPLE MACHINE LEARNING MODELS")
print("="*60)

best_model = None
best_model_name = ""
best_r2 = -float("inf")

model_results = {}

for name, model in models.items():
    model.fit(xtrain_scaled, ytrain)
    ypred = model.predict(xtest_scaled)
    
    r2 = r2_score(ytest, ypred)
    mae = mean_absolute_error(ytest, ypred)
    rmse = np.sqrt(mean_squared_error(ytest, ypred))
    
    model_results[name] = {"R2": r2, "MAE": mae, "RMSE": rmse, "model": model}
    print(f"-> {name:20s} | R^2 Score: {r2:.4f} | MAE: {mae:.4f} | RMSE: {rmse:.4f}")
    
    if r2 > best_r2:
        best_r2 = r2
        best_model_name = name
        best_model = model

print("="*60)
print(f"BEST MODEL SELECTED: {best_model_name} (R^2 Score = {best_r2:.4f})")
print("="*60)

# ============================================================================
# 5. Saving Best Model & Scaler
# ============================================================================

MODEL_DIR = os.path.dirname(os.path.abspath(__file__))

scaler_filename = os.path.join(MODEL_DIR, "scaled_data.sav")
model_filename = os.path.join(MODEL_DIR, "trained_model_lr.sav")

pk.dump(sc, open(scaler_filename, "wb"))
pk.dump(best_model, open(model_filename, "wb"))

print(f"\n[OK] Scaler saved to: {scaler_filename}")
print(f"[OK] Best Model ({best_model_name}) saved to: {model_filename}")

# Test verification
sample_input = np.array([[2, 2.4, 4, 0, 6.0, 5, 75000, 0, 0, 1, 0]]) # Compact, 2.4L, 4cyl, AV, CO2=6, Age=5, Mileage=75k, Fuel=X
sample_scaled = sc.transform(sample_input)
pred = best_model.predict(sample_scaled)[0]
print(f"[OK] Sample Test Prediction (Compact 2.4L 5-yr old 75k km): {round(pred, 2)} L/100km")


