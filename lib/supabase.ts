import { createClient } from "@supabase/supabase-js";

// "personal" is the one project behind all of Rajeev's apps. This key is meant to be public:
// what it can reach is decided by the rules in supabase/migrations.
const url = "https://mwklwmwauxgzzbnjmnbh.supabase.co";
const key = "sb_publishable_cf2Re5vM403PJkq6vj8W8A_Sdo3ECMU";

export const supabase = createClient(url, key, { auth: { storageKey: "rajeev-auth", detectSessionInUrl: false } });
