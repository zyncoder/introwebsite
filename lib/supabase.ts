import { createClient } from "@supabase/supabase-js";

// "personal" is the one project behind all of Rajeev's apps. This key is meant to be public:
// what it can reach is decided by the rules in supabase/migrations.
const url = "https://mwklwmwauxgzzbnjmnbh.supabase.co";
const key = "sb_publishable_cf2Re5vM403PJkq6vj8W8A_Sdo3ECMU";

/** A used or expired email link comes back with its error after the #. Read before the client tidies it away. */
export const linkFailed = typeof location !== "undefined" && /[#&?]error(_code)?=/.test(location.hash + location.search);

export const supabase = createClient(url, key, { auth: { storageKey: "rajeev-auth" } });
