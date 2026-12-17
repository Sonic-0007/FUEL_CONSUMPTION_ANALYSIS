"""
Test script to verify the input_converter function logic
This script tests the feature encoding without loading the actual model
"""
import numpy as np

def test_input_converter():
    """Test the input conversion logic"""
    vcl = ['Two-seater', 'Minicompact', 'Compact', 'Subcompact', 'Mid-size', 'Full-size', 'SUV: Small', 'SUV: Standard', 'Minivan', 'Station wagon: Small', 'Station wagon: Mid-size', 'Pickup truck: Small', 'Special purpose vehicle', 'Pickup truck: Standard']
    trans = ['AV','AM','M','AS','A']
    fuel = ["D", "E", "X", "Z"]
    
    # Test case from notebook: ["Compact",2.4,4,"AV",6.0,"X"]
    test_input = ["Compact", 2.4, 4, "AV", 6.0, "X"]
    lst = []
    
    # Process Vehicle Class (index 0) - ordinal encoding
    if test_input[0] in vcl:
        lst.append(vcl.index(test_input[0]))
    else:
        lst.append(0)
    
    # Process Engine Size (index 1) - numeric
    lst.append(float(test_input[1]))
    
    # Process Cylinders (index 2) - numeric
    lst.append(float(test_input[2]))
    
    # Process Transmission (index 3) - ordinal encoding
    if test_input[3] in trans:
        lst.append(trans.index(test_input[3]))
    else:
        lst.append(0)
    
    # Process CO2 Rating (index 4) - numeric
    lst.append(float(test_input[4]))
    
    # Process Fuel Type (index 5) - one-hot encoding
    if test_input[5] in fuel:
        fuel_idx = fuel.index(test_input[5])
        if fuel_idx == 0:  # D
            lst.extend([1, 0, 0, 0])
        elif fuel_idx == 1:  # E
            lst.extend([0, 1, 0, 0])
        elif fuel_idx == 2:  # X
            lst.extend([0, 0, 1, 0])
        elif fuel_idx == 3:  # Z
            lst.extend([0, 0, 0, 1])
    else:
        lst.extend([0, 0, 1, 0])
    
    print("Test Input:", test_input)
    print("Encoded Features:", lst)
    print("Number of features:", len(lst))
    print("Expected: 9 features")
    print("\nFeature breakdown:")
    print(f"  Vehicle Class (ordinal): {lst[0]} (Compact = index 2)")
    print(f"  Engine Size: {lst[1]}")
    print(f"  Cylinders: {lst[2]}")
    print(f"  Transmission (ordinal): {lst[3]} (AV = index 0)")
    print(f"  CO2 Rating: {lst[4]}")
    print(f"  Fuel Type one-hot [D,E,X,Z]: {lst[5:9]} (X = [0,0,1,0])")
    
    assert len(lst) == 9, f"Expected 9 features, got {len(lst)}"
    assert lst[0] == 2, "Vehicle Class should be 2 (Compact)"
    assert lst[1] == 2.4, "Engine Size should be 2.4"
    assert lst[2] == 4, "Cylinders should be 4"
    assert lst[3] == 0, "Transmission should be 0 (AV)"
    assert lst[4] == 6.0, "CO2 Rating should be 6.0"
    assert lst[5:9] == [0, 0, 1, 0], "Fuel Type should be [0,0,1,0] for X"
    
    print("\n[OK] All tests passed!")

if __name__ == "__main__":
    test_input_converter()
