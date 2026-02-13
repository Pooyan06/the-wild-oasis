import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://mimsxizzvmwrplkszjso.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1pbXN4aXp6dm13cnBsa3N6anNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAzMzc4OTUsImV4cCI6MjA3NTkxMzg5NX0.6LBNhQIZbQuUIWsjgsbjGiaZlc_2y_9W09bukTLrMq0";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
