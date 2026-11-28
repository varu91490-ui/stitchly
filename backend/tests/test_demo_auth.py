import pytest

def test_demo_login_creates_isolated_data(client):
    response = client.post("/api/v1/auth/demo-login")
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["is_demo"] is True
    assert "Royal Lavender" in data["shop_name"]
    
    token = data["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    
    # Verify customers seeded
    cust_res = client.get("/api/v1/customers", headers=headers)
    assert cust_res.status_code == 200
    customers = cust_res.json()
    assert len(customers) >= 4
    names = [c["name"] for c in customers]
    assert any("Priyanka" in n for n in names)
    assert any("Sunita" in n for n in names)
    
    # Verify orders seeded
    orders_res = client.get("/api/v1/orders", headers=headers)
    assert orders_res.status_code == 200
    orders = orders_res.json()
    assert len(orders) >= 3
    
    # Verify measurements seeded
    meas_res = client.get("/api/v1/measurements", headers=headers)
    assert meas_res.status_code == 200
    measurements = meas_res.json()
    assert len(measurements) >= 2
    
    # Verify dashboard summary
    dash_res = client.get("/api/v1/reports/dashboard", headers=headers)
    assert dash_res.status_code == 200
    dash = dash_res.json()
    assert float(dash["total_outstanding"]) >= 0
    assert float(dash["today_received"]) >= 0
