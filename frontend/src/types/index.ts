export interface User {
  id: number;
  name: string;
  username: string;
  shop_name?: string | null;
  phone?: string | null;
  preferred_language?: string | null;
  is_demo?: boolean;
  created_at?: string;
}

export interface Customer {
  id: number;
  user_id: number;
  name: string;
  phone?: string | null;
  address?: string | null;
  notes?: string | null;
  created_at: string;
  updated_at: string;
  total_order_value: number;
  total_paid: number;
  outstanding_balance: number;
  orders_count: number;
}

export interface OrderItem {
  id?: number;
  order_id?: number;
  garment_name: string;
  quantity: number;
  unit_price: number;
  line_total: number;
  design_ref?: string | null;
  fabric_ref?: string | null;
  notes?: string | null;
}

export interface Order {
  id: number;
  user_id: number;
  customer_id: number;
  customer_name?: string;
  order_date: string;
  expected_delivery_date?: string | null;
  status: 'NEW' | 'ORDER_RECEIVED' | 'MEASURED' | 'CUTTING' | 'STITCHING' | 'FINISHING' | 'IN_PROGRESS' | 'READY' | 'DELIVERED' | 'CANCELLED' | string;
  pricing_mode: 'GARMENT_WISE' | 'COMBINED';
  total_amount: number;
  paid_amount: number;
  remaining_balance: number;
  design_ref?: string | null;
  fabric_ref?: string | null;
  notes?: string | null;
  created_at: string;
  updated_at: string;
  items: OrderItem[];
}

export interface Measurement {
  id: number;
  user_id: number;
  customer_id: number;
  garment_type: string;
  title?: string | null;
  measurements_data: string; // JSON string or text
  unit: string;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: number;
  user_id: number;
  customer_id: number;
  customer_name?: string;
  order_id?: number | null;
  amount: number;
  payment_method: 'CASH' | 'UPI' | 'OTHER';
  payment_date: string;
  payment_type: 'ADVANCE' | 'PARTIAL' | 'FULL' | 'CORRECTION' | 'REFUND';
  notes?: string | null;
  created_at: string;
}

export interface Expense {
  id: number;
  user_id: number;
  category: string;
  description?: string | null;
  amount: number;
  expense_date: string;
  notes?: string | null;
  created_at: string;
}

export interface DashboardSummary {
  today_received: number;
  total_outstanding: number;
  new_orders_today: number;
  orders_in_progress: number;
  orders_ready: number;
  orders_delivered_today: number;
  today_expenses: number;
  today_net_cash: number;
  month_received: number;
  month_expenses: number;
  today_collected?: number;
  active_orders?: number;
}

export interface DailyReport {
  report_date: string;
  total_orders_created: number;
  total_order_value: number;
  total_payments_collected: number;
  total_expenses: number;
  outstanding_balance_created: number;
  orders_delivered_count: number;
  net_cash_movement: number;
  date?: string;
  net_cash?: number;
  total_received?: number;
}

export interface MonthlyReport {
  year: number;
  month: number;
  total_orders?: number;
  total_revenue?: number;
  total_collected?: number;
  total_expenses: number;
  net_profit: number;
  outstanding_balance?: number;
  total_income?: number;
  total_orders_count?: number;
}

export interface MatchedCustomer {
  id: number;
  name: string;
  phone?: string | null;
  outstanding_balance: number;
}

export interface ExtractedGarment {
  garment_name: string;
  quantity: number;
  unit_price?: number | null;
  line_total?: number | null;
}

export interface VoiceParseResponse {
  original_transcript: string;
  intent: string;
  customer_name?: string | null;
  customer_id?: number | null;
  matched_customers: MatchedCustomer[];
  is_ambiguous_customer: boolean;
  garments: ExtractedGarment[];
  total_amount?: number | null;
  advance_amount?: number | null;
  delivery_date?: string | null;
  expected_delivery_date?: string | null;
  missing_fields: string[];
  draft_id?: number | null;
  kannada_summary: string;
}

export interface VoiceQueryResponse {
  query: string;
  intent: string;
  kannada_response: string;
  data?: any;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user_id: number;
  name: string;
  username: string;
  shop_name?: string | null;
  phone?: string | null;
  preferred_language?: string | null;
  is_demo?: boolean;
}

export interface DesignGalleryItem {
  id: number;
  user_id?: number | null;
  design_code: string;
  title: string;
  category: string;
  svg_icon?: string | null;
  image_url?: string | null;
  description?: string | null;
  tags?: string | null;
  difficulty_level: string;
  created_at: string;
}

export interface FabricItem {
  id: number;
  user_id?: number | null;
  name: string;
  category: string;
  color_hex: string;
  price_per_meter: number;
  in_stock: boolean;
  popularity_score: number;
  description?: string | null;
  care_instructions?: string | null;
  created_at: string;
}

export interface Appointment {
  id: number;
  user_id: number;
  customer_id: number;
  customer_name?: string | null;
  order_id?: number | null;
  appointment_type: 'TRIAL_FITTING' | 'MEASUREMENT' | 'DELIVERY' | 'CONSULTATION' | string;
  scheduled_at: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'RESCHEDULED' | 'CANCELLED' | string;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface InventoryItem {
  id: number;
  user_id: number;
  item_name: string;
  category: string;
  quantity: number;
  unit: string;
  min_threshold: number;
  unit_cost: number;
  is_low_stock?: boolean;
  created_at: string;
  updated_at: string;
}

export interface SmartInsights {
  shop_name: string;
  period?: string;
  historical_metrics: {
    total_orders: number;
    completed_deliveries: number;
    pending_orders: number;
    total_order_value: number;
    actual_cash_collected: number;
    outstanding_payments: number;
    total_expenses: number;
    estimated_profit: number;
    average_ticket_size: number;
    upcoming_deliveries?: number;
    overdue_orders?: number;
    total_customers?: number;
    repeat_customers?: number;
    customer_retention_rate_pct: number;
    order_status_distribution?: Record<string, number>;
    top_profitable_garments: Array<{ name: string; count: number; revenue: number }>;
    popular_designs?: Array<{ name: string; count: number }>;
    popular_fabrics?: Array<{ name: string; count: number }>;
  };
  predictive_forecasts: {
    is_algorithmic_projection: boolean;
    disclaimer?: string;
    confidence_level: string;
    active_orders_in_production: number;
    active_garments_in_queue: number;
    capacity_utilization_pct: number;
    pipeline_receivable_forecast: number;
    projected_next_month_revenue: number;
    recommended_focus: string;
  };
}
