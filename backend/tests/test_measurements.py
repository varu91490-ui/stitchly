import json
import pytest

def test_measurement_crud_flow(client):
    res = client.post("/api/v1/auth/demo-login")
    token = res.json()["access_token"]
    auth_headers = {"Authorization": f"Bearer {token}"}

    # Get a customer
    cust_res = client.get("/api/v1/customers", headers=auth_headers)
    assert cust_res.status_code == 200
    customers = cust_res.json()
    assert len(customers) > 0
    customer_id = customers[0]["id"]

    # 1. Create measurement
    meas_dict = {
        "chest": 36,
        "waist": 30,
        "length": 14.5,
        "shoulder": 14,
        "front_neck_depth": 7,
        "back_neck_depth": 9.5
    }
    payload = {
        "customer_id": customer_id,
        "garment_type": "Blouse",
        "title": "Bridal Blouse Fit",
        "measurements_data": json.dumps(meas_dict),
        "unit": "inches",
        "notes": "Wedding embroidery special cut"
    }
    create_res = client.post("/api/v1/measurements", json=payload, headers=auth_headers)
    assert create_res.status_code == 201
    meas = create_res.json()
    meas_id = meas["id"]
    assert meas["garment_type"].lower() == "blouse"
    assert "chest" in meas["measurements_data"]
    assert meas["notes"] == "Wedding embroidery special cut"

    # 2. Get measurement by ID
    get_res = client.get(f"/api/v1/measurements/{meas_id}", headers=auth_headers)
    assert get_res.status_code == 200
    assert get_res.json()["id"] == meas_id

    # 3. List measurements for customer
    list_res = client.get(f"/api/v1/measurements?customer_id={customer_id}", headers=auth_headers)
    assert list_res.status_code == 200
    all_meas = list_res.json()
    assert any(m["id"] == meas_id for m in all_meas)

    # 4. Update measurement
    updated_dict = {"chest": 36.5, "waist": 30}
    update_res = client.put(
        f"/api/v1/measurements/{meas_id}",
        json={"notes": "Updated neck depth preference", "measurements_data": json.dumps(updated_dict)},
        headers=auth_headers
    )
    assert update_res.status_code == 200
    assert update_res.json()["notes"] == "Updated neck depth preference"
    assert "36.5" in update_res.json()["measurements_data"]

    # 5. Delete measurement
    del_res = client.delete(f"/api/v1/measurements/{meas_id}", headers=auth_headers)
    assert del_res.status_code == 204

    # Verify deleted
    get_del = client.get(f"/api/v1/measurements/{meas_id}", headers=auth_headers)
    assert get_del.status_code == 404
