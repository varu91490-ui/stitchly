import pytest

def test_bundled_design_gallery(client):
    # Public endpoint - no auth required
    res = client.get("/api/v1/gallery")
    assert res.status_code == 200
    designs = res.json()
    assert len(designs) >= 6
    codes = [d["design_code"] for d in designs]
    assert "BL-101" in codes
    assert "NK-201" in codes
    assert "SL-301" in codes

    # Test category filter
    blouse_res = client.get("/api/v1/gallery?category=blouse")
    assert blouse_res.status_code == 200
    blouses = blouse_res.json()
    assert all(b["category"] == "blouse" for b in blouses)

def test_bundled_fabric_catalogue(client):
    # Public endpoint - no auth required
    res = client.get("/api/v1/fabrics")
    assert res.status_code == 200
    fabrics = res.json()
    assert len(fabrics) >= 5
    names = [f["name"] for f in fabrics]
    assert any("Mysore" in n for n in names)
    assert any("Banarasi" in n for n in names)

def test_appointments_flow(client):
    res = client.post("/api/v1/auth/demo-login")
    token = res.json()["access_token"]
    auth_headers = {"Authorization": f"Bearer {token}"}

    # Get a customer
    cust_res = client.get("/api/v1/customers", headers=auth_headers)
    customer_id = cust_res.json()[0]["id"]

    # 1. Create appointment
    appt_payload = {
        "customer_id": customer_id,
        "appointment_type": "TRIAL_FITTING",
        "scheduled_at": "2026-12-05T15:30:00Z",
        "status": "SCHEDULED",
        "notes": "Bridal blouse first trial fitting"
    }
    create_res = client.post("/api/v1/appointments", json=appt_payload, headers=auth_headers)
    assert create_res.status_code == 201
    appt = create_res.json()
    appt_id = appt["id"]
    assert appt["appointment_type"] == "TRIAL_FITTING"
    assert appt["customer_name"] is not None

    # 2. List appointments
    list_res = client.get("/api/v1/appointments", headers=auth_headers)
    assert list_res.status_code == 200
    assert any(a["id"] == appt_id for a in list_res.json())

    # 3. Update appointment
    up_res = client.put(f"/api/v1/appointments/{appt_id}", json={"status": "COMPLETED"}, headers=auth_headers)
    assert up_res.status_code == 200
    assert up_res.json()["status"] == "COMPLETED"

def test_inventory_flow(client):
    res = client.post("/api/v1/auth/demo-login")
    token = res.json()["access_token"]
    auth_headers = {"Authorization": f"Bearer {token}"}

    # 1. List starter inventory
    inv_res = client.get("/api/v1/inventory", headers=auth_headers)
    assert inv_res.status_code == 200
    items = inv_res.json()
    assert len(items) >= 4
    item_id = items[0]["id"]
    old_qty = float(items[0]["quantity"])

    # 2. Adjust inventory quantity
    adj_res = client.post(f"/api/v1/inventory/{item_id}/adjust?delta=5.0", headers=auth_headers)
    assert adj_res.status_code == 200
    new_qty = float(adj_res.json()["quantity"])
    assert new_qty == old_qty + 5.0

def test_smart_insights(client):
    res = client.post("/api/v1/auth/demo-login")
    token = res.json()["access_token"]
    auth_headers = {"Authorization": f"Bearer {token}"}

    insights_res = client.get("/api/v1/insights", headers=auth_headers)
    assert insights_res.status_code == 200
    data = insights_res.json()

    assert "historical_metrics" in data
    assert "predictive_forecasts" in data
    assert data["historical_metrics"]["total_orders_lifetime"] >= 3
    assert data["predictive_forecasts"]["is_algorithmic_projection"] is True
    assert "capacity_utilization_pct" in data["predictive_forecasts"]
