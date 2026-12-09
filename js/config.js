/* Beast PinBall — deployment config.
 * Leave supabaseUrl empty to keep high scores in this browser only (localStorage).
 * To turn on GLOBAL high scores, create the free Supabase project described in
 * backend/README.md and paste the two public values below. The publishable key is
 * designed to be public; Row Level Security in backend/supabase.sql limits it to
 * reading scores and inserting new ones.
 *
 * v3.1: the global leaderboard runs on LootLocker (game 109353). gameKey is a CLIENT "dev_" Game API key, which is meant to ship in
 * the browser. Never put a server or admin key here. Set lootlocker to null (or enabled:false) to run on this-device scores only. */
window.BEAST_CONFIG = {
  supabaseUrl: '',          // e.g. 'https://abcdefghijkl.supabase.co'
  supabasePublishableKey: '', // e.g. 'sb_publishable_xxxxxxxx'
  table: 'scores',
  dailyTable: '',           // optional: 'daily_scores' (see backend/supabase.sql) for a global Today's Challenge board
  lootlocker: {
    enabled: true,
    apiDomain: 'https://nl4k3rjm.api.lootlocker.com/',
    gameId: 109353,
    gameKey: 'dev_3c3e9297da7b4063a9ee5133a5b02bf9',
    gameVersion: '3.1.0.0',
    timeoutMs: 4000,
    boards: {
      '3d': { alltime: 'bp3d_alltime', weekly: 'bp3d_weekly', daily: 'bp3d_daily' },
      '2d': { alltime: 'bp2d_alltime', weekly: 'bp2d_weekly', daily: 'bp2d_daily' },
    },
  },
};
