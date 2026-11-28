import pytest
from app.models.design_gallery import DesignGalleryItem
from app.models.fabric import FabricItem
from app.models.inventory import InventoryItem

def test_signup_with_shop_details(client):
    payload = {
        "name": "Ananya Sharma",
        "username": "ananya_boutique_test",
        "password": "SecurePassword123!",
        "shop_name": "Ananya Couture Studio",
        "phone": "9876543210"
    }
    res = client.post("/api/v1/auth/register", json=payload)
    assert res.status_code in (200, 201)
    data = res.json()
    assert "access_token" in data
    assert data["shop_name"] == "Ananya Couture Studio"
    assert data["phone"] == "9876543210"

def test_design_studio_thirty_plus_items(client):
    res = client.get("/api/v1/gallery")
    assert res.status_code == 200
    designs = res.json()
    assert len(designs) >= 30
    
    categories = [d["category"].lower() for d in designs]
    blouses = [c for c in categories if c == "blouse"]
    necks = [c for c in categories if c == "neck"]
    sleeves = [c for c in categories if c == "sleeve"]
    
    assert len(blouses) >= 10
    assert len(necks) >= 10
    assert len(sleeves) >= 10

def test_fabric_catalogue_twelve_items(client):
    res = client.get("/api/v1/fabrics")
    assert res.status_code == 200
    fabrics = res.json()
    assert len(fabrics) >= 10
    categories = {f["category"] for f in fabrics}
    assert "Cotton" in categories
    assert "Silk" in categories
    assert "Banarasi Silk" in categories
    assert "Chiffon" in categories
    assert "Velvet" in categories

def test_measurements_customer_integration(client):
    # Login as demo judge
    res = client.post("/api/v1/auth/demo-login")
    token = res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    
    # Get customers
    cust_res = client.get("/api/v1/customers", headers=headers)
    assert cust_res.status_code == 200
    customers = cust_res.json()
    assert len(customers) > 0
    cid = customers[0]["id"]
    
    # Create new measurement
    m_payload = {
        "customer_id": cid,
        "garment_type": "blouse",
        "title": "Grand Silk Saree Blouse Fitting",
        "measurements_data": '{"chest": 34, "waist": 28, "length": 14.5, "front_neck": 7.0}',
        "unit": "inches",
        "notes": "Padded cup styling required"
    }
    create_res = client.post("/api/v1/measurements", json=m_payload, headers=headers)
    assert create_res.status_code in (200, 201)
    m_data = create_res.json()
    assert m_data["garment_type"] == "blouse"
    assert m_data["customer_id"] == cid
    
    # List measurements for customer
    list_res = client.get(f"/api/v1/measurements/customer/{cid}", headers=headers)
    assert list_res.status_code == 200
    cust_measurements = list_res.json()
    assert any(m["id"] == m_data["id"] for m in cust_measurements)

def test_insights_period_filters(client):
    res = client.post("/api/v1/auth/demo-login")
    token = res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    
    for period in ["today", "this_week", "this_month", "this_year", "all"]:
        r = client.get(f"/api/v1/insights?period={period}", headers=headers)
        assert r.status_code == 200
        data = r.json()
        assert data["period"] == period
        assert "historical_metrics" in data
        assert "predictive_forecasts" in data
        assert "actual_cash_collected" in data["historical_metrics"]
        assert "outstanding_payments" in data["historical_metrics"]
        assert "estimated_profit" in data["historical_metrics"]

def test_multi_tenant_data_isolation(client):
    # Register User A
    res_a = client.post("/api/v1/auth/register", json={
        "name": "Shop Owner A",
        "username": "user_tenant_a",
        "password": "Password123!",
        "shop_name": "Shop A"
    })
    assert res_a.status_code in (200, 201)
    token_a = res_a.json()["access_token"]
    headers_a = {"Authorization": f"Bearer {token_a}"}
    
    # User A creates a customer
    cust_res = client.post("/api/v1/customers", json={
        "name": "Secret Customer of Shop A",
        "phone": "9999911111"
    }, headers=headers_a)
    assert cust_res.status_code in (200, 201)
    cust_a_id = cust_res.json()["id"]
    
    # Register User B
    res_b = client.post("/api/v1/auth/register", json={
        "name": "Shop Owner B",
        "username": "user_tenant_b",
        "password": "Password123!",
        "shop_name": "Shop B"
    })
    assert res_b.status_code in (200, 201)
    token_b = res_b.json()["access_token"]
    headers_b = {"Authorization": f"Bearer {token_b}"}
    
    # User B should NOT see User A's customer
    list_b = client.get("/api/v1/customers", headers=headers_b)
    assert list_b.status_code == 200
    b_customers = list_b.json()
    assert not any(c["id"] == cust_a_id for c in b_customers)
    
    # User B should NOT be able to view User A's customer directly
    get_b = client.get(f"/api/v1/customers/{cust_a_id}", headers=headers_b)
    assert get_b.status_code == 404
