from decimal import Decimal
from datetime import datetime, timezone, timedelta
from sqlalchemy.orm import Session
from app.models.user import User
from app.models.customer import Customer
from app.models.order import Order, OrderItem
from app.models.payment import Payment
from app.models.expense import Expense
from app.models.measurement import Measurement
from app.core.security import get_password_hash

def seed_demo_boutique(db: Session, demo_user: User):
    """
    Populates isolated, high-quality boutique sample data exclusively
    for the competition demo account.
    """
    # Check if demo user already has sample records
    existing_cust = db.query(Customer).filter(Customer.user_id == demo_user.id).first()
    if existing_cust:
        return # Already seeded

    now = datetime.now(timezone.utc)

    # 1. Sample Customers
    cust1 = Customer(
        user_id=demo_user.id,
        name="ಪ್ರಿಯಾಂಕಾ ರಾವ್ (Priyanka Rao)",
        phone="9845112233",
        address="12th Cross, Malleshwaram, Bengaluru",
        notes="Regular bridal boutique customer. Prefers deep back-neck."
    )
    cust2 = Customer(
        user_id=demo_user.id,
        name="ಅನನ್ಯಾ ಶರ್ಮಾ (Ananya Sharma)",
        phone="9988776655",
        address="100ft Road, Indiranagar, Bengaluru",
        notes="College professor. Prefers cotton fabrics with bell sleeves."
    )
    cust3 = Customer(
        user_id=demo_user.id,
        name="ಸುನಿತಾ ಗೌಡ (Sunita Gowda)",
        phone="9731224466",
        address="4th Block, Jayanagar, Bengaluru",
        notes="Wedding order. Needs timely delivery."
    )
    cust4 = Customer(
        user_id=demo_user.id,
        name="ರಾಜೇಶ್ ಕುಮಾರ್ (Rajesh Kumar)",
        phone="9122334455",
        address="5th Block, Koramangala, Bengaluru",
        notes="Formal shirts and linen trousers."
    )
    db.add_all([cust1, cust2, cust3, cust4])
    db.commit()
    db.refresh(cust1)
    db.refresh(cust2)
    db.refresh(cust3)
    db.refresh(cust4)

    # 2. Saved Measurements
    meas1 = Measurement(
        user_id=demo_user.id,
        customer_id=cust1.id,
        garment_type="blouse",
        title="Royal Bridal Fit",
        measurements_data='{"shoulder":"14.5","bust":"36.0","waist":"30.0","length":"14.0","sleeve_length":"10.5","armhole":"16.0","front_neck":"6.5","back_neck":"9.0","neck_width":"3.0"}',
        unit="inches",
        notes="Padded blouse with sweetheart neckline and latkan hooks."
    )
    meas2 = Measurement(
        user_id=demo_user.id,
        customer_id=cust2.id,
        garment_type="kurti",
        title="Comfort A-Line",
        measurements_data='{"shoulder":"15.0","bust":"38.0","waist":"32.0","hip":"40.0","dress_length":"42.0","sleeve_length":"16.0","armhole":"17.0"}',
        unit="inches",
        notes="Loose fit with side slits."
    )
    db.add_all([meas1, meas2])
    db.commit()

    # 3. Sample Orders across stages
    # Order 1: Priyanka - Bridal Blouse (In Progress / Stitching)
    ord1 = Order(
        user_id=demo_user.id,
        customer_id=cust1.id,
        order_date=now - timedelta(days=2),
        expected_delivery_date=now + timedelta(days=3),
        status="STITCHING",
        pricing_mode="GARMENT_WISE",
        total_amount=Decimal("1300.00"),
        design_ref="BL-102: Sweetheart Neck & Zari Embroidered Sleeves",
        fabric_ref="Banarasi Silk",
        notes="Extra margin 1.5 inches inside."
    )
    db.add(ord1)
    db.commit()
    db.refresh(ord1)

    item1 = OrderItem(
        order_id=ord1.id,
        garment_name="Bridal Designer Blouse",
        quantity=2,
        unit_price=Decimal("650.00"),
        line_total=Decimal("1300.00"),
        design_ref="BL-102",
        fabric_ref="Banarasi Silk"
    )
    db.add(item1)

    # Advance payment for Order 1
    pay1 = Payment(
        user_id=demo_user.id,
        customer_id=cust1.id,
        order_id=ord1.id,
        amount=Decimal("500.00"),
        payment_method="UPI",
        payment_type="ADVANCE",
        payment_date=now - timedelta(days=2),
        notes="GPay advance received"
    )
    db.add(pay1)

    # Order 2: Ananya - Designer Kurti & Palazzo (Ready for Delivery)
    ord2 = Order(
        user_id=demo_user.id,
        customer_id=cust2.id,
        order_date=now - timedelta(days=5),
        expected_delivery_date=now,
        status="READY",
        pricing_mode="GARMENT_WISE",
        total_amount=Decimal("850.00"),
        design_ref="NK-204: Boat Neck with Bell Sleeves",
        fabric_ref="Pure Chanderi Cotton",
        notes="Steam press completed, packed."
    )
    db.add(ord2)
    db.commit()
    db.refresh(ord2)

    item2 = OrderItem(
        order_id=ord2.id,
        garment_name="Designer Kurti & Palazzo Set",
        quantity=1,
        unit_price=Decimal("850.00"),
        line_total=Decimal("850.00"),
        design_ref="NK-204",
        fabric_ref="Pure Chanderi Cotton"
    )
    db.add(item2)

    pay2 = Payment(
        user_id=demo_user.id,
        customer_id=cust2.id,
        order_id=ord2.id,
        amount=Decimal("850.00"),
        payment_method="CASH",
        payment_type="FULL",
        payment_date=now - timedelta(days=5),
        notes="Full payment received in cash"
    )
    db.add(pay2)

    # Order 3: Sunita - Saree Fall Pico & Blouse Alteration (Delivered)
    ord3 = Order(
        user_id=demo_user.id,
        customer_id=cust3.id,
        order_date=now - timedelta(days=8),
        expected_delivery_date=now - timedelta(days=3),
        status="DELIVERED",
        pricing_mode="GARMENT_WISE",
        total_amount=Decimal("450.00"),
        design_ref="Standard Saree Fall Pico",
        notes="Customer collected on Thursday."
    )
    db.add(ord3)
    db.commit()
    db.refresh(ord3)

    item3a = OrderItem(order_id=ord3.id, garment_name="Saree Fall & Pico", quantity=2, unit_price=Decimal("150.00"), line_total=Decimal("300.00"))
    item3b = OrderItem(order_id=ord3.id, garment_name="Blouse Alteration", quantity=1, unit_price=Decimal("150.00"), line_total=Decimal("150.00"))
    db.add_all([item3a, item3b])

    pay3 = Payment(
        user_id=demo_user.id,
        customer_id=cust3.id,
        order_id=ord3.id,
        amount=Decimal("450.00"),
        payment_method="UPI",
        payment_type="FULL",
        payment_date=now - timedelta(days=3),
        notes="PhonePe on delivery"
    )
    db.add(pay3)

    # Order 4: Rajesh - Linen Formal Shirts (Cutting stage)
    ord4 = Order(
        user_id=demo_user.id,
        customer_id=cust4.id,
        order_date=now - timedelta(days=1),
        expected_delivery_date=now + timedelta(days=4),
        status="CUTTING",
        pricing_mode="GARMENT_WISE",
        total_amount=Decimal("1100.00"),
        design_ref="Standard Mandarin Collar",
        fabric_ref="Pure Linen",
        notes="Double stitch on shoulders."
    )
    db.add(ord4)
    db.commit()
    db.refresh(ord4)

    item4 = OrderItem(
        order_id=ord4.id,
        garment_name="Men's Linen Shirt",
        quantity=2,
        unit_price=Decimal("550.00"),
        line_total=Decimal("1100.00"),
        fabric_ref="Pure Linen"
    )
    db.add(item4)

    pay4 = Payment(
        user_id=demo_user.id,
        customer_id=cust4.id,
        order_id=ord4.id,
        amount=Decimal("500.00"),
        payment_method="CASH",
        payment_type="ADVANCE",
        payment_date=now - timedelta(days=1),
        notes="Cash advance"
    )
    db.add(pay4)

    # 4. Realistic Boutique Expenses
    exp1 = Expense(
        user_id=demo_user.id,
        category="ದಾರ ಮತ್ತು ಸಾಮಗ್ರಿಗಳು (Thread & Needles)",
        amount=Decimal("240.00"),
        description="10 Coats silk thread reels & embroidery needles",
        expense_date=now - timedelta(days=4)
    )
    exp2 = Expense(
        user_id=demo_user.id,
        category="ಬಟ್ಟೆ ಮತ್ತು ಲೈನಿಂಗ್ (Fabric & Lining Material)",
        amount=Decimal("680.00"),
        description="10m Cotton lining fabric & collar canvas",
        expense_date=now - timedelta(days=3)
    )
    exp3 = Expense(
        user_id=demo_user.id,
        category="ವಿದ್ಯುತ್ (Shop Electricity)",
        amount=Decimal("950.00"),
        description="Boutique electricity & steam iron bill",
        expense_date=now - timedelta(days=6)
    )
    exp4 = Expense(
        user_id=demo_user.id,
        category="ಯಂತ್ರ ರಿಪೇರಿ ಮತ್ತು ಸರ್ವಿಸ್ (Machine Maintenance)",
        amount=Decimal("350.00"),
        description="Juki industrial sewing machine oil & tension servicing",
        expense_date=now - timedelta(days=7)
    )
    db.add_all([exp1, exp2, exp3, exp4])
    db.commit()
