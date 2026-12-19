'use strict';
/* 투자 거울 (invest-mirror)
 * - 앱 코드에는 실제 계좌 정보가 없다. DEMO는 익명 샘플 데이터.
 * - 내 데이터는 <input type=file>로 불러온 JSON을 localStorage에만 저장한다.
 */
const DEMO = {"meta":{"app":"invest-mirror","schema":1,"title":"익명 데모 데이터 (샘플)","basis_date":"2026-12-19","generated_at":"demo","sources":["demo"],"disclaimer":"실제 계좌 정보가 없는 익명 샘플입니다. 내 데이터(.json)를 불러오면 이 기기에만 저장됩니다."},"portfolio":{"app":{"unrealized_pnl_won":-19103000,"unrealized_pct":-24.47,"realized_pnl_won":16300000,"realized_pct":0.5,"dividend_gross_won":546440,"dividend_pct":0.7,"total_pnl_won":-2256560,"total_pct":-2.89},"detail":{"count":8,"principal_won":78080000,"valuation_won":58977000,"unrealized_pnl_won":-19103000,"realized_pnl_won":16300000},"implied":{"principal_won":78080000,"valuation_won":58977000,"breakeven_rise_pct":32.4},"adjusted":{"unrealized_pnl_won":-19103000,"realized_pnl_won":14250000,"dividend_net_won":470000,"dividend_gross_won":546440,"dividend_tax_won":76440,"total_pnl_won":-4383000,"gap_vs_app_won":-2126440,"gap_from_verified_won":-2050000}},"discrepancies":[{"code":"900006","name":"예시플랫폼","status":"gap","verified":true,"source":"namu","severity":"high","domino_realized_won":5000000,"adjusted_realized_won":2950000,"namu_net_won":2950000,"namu_gross_won":3050000,"namu_fee_won":100000,"gap_won":2050000,"gap_gross_won":1950000,"gap_pct_of_domino":41.0,"correction_won":-2050000,"namu_period":"2025-04-02 ~ 2026-05-27 (체결 4건, 데모)","namu_years":[],"summary":"도미노 +500만 vs 나무증권 실측 세후 +295만 — 괴리 −205만 (세전 +305만 · 제비용 10만) [데모]","evidence":["데모 데이터: 실제 계좌 정보가 아닙니다","나무증권 실측 대조: 세후 +295만 / 세전 +305만 (제비용 10만)","대체입출고 원가처리 차이 가정(데모)"],"note":"데모용 예시입니다. 내 데이터를 불러오면 실제 실측 교차검증 결과로 바뀝니다.","namu_trades":[{"date":"2025-04-02","side":"현금매수","shares":200,"price_won":40000,"amount_won":8000000,"realized_pnl":null,"fee":null},{"date":"2025-09-10","side":"현금매수","shares":120,"price_won":38000,"amount_won":4560000,"realized_pnl":null,"fee":null},{"date":"2026-01-22","side":"현금매도","shares":100,"price_won":36000,"amount_won":3600000,"realized_pnl":1000000,"fee":37900},{"date":"2026-06-02","side":"현금매도","shares":100,"price_won":33000,"amount_won":3300000,"realized_pnl":1950000,"fee":62100}]}],"namu_verified":[{"code":"900006","name":"예시플랫폼","status":"gap","verified":true,"source":"namu","severity":"high","domino_realized_won":5000000,"adjusted_realized_won":2950000,"namu_net_won":2950000,"namu_gross_won":3050000,"namu_fee_won":100000,"gap_won":2050000,"gap_gross_won":1950000,"gap_pct_of_domino":41.0,"correction_won":-2050000,"namu_period":"2025-04-02 ~ 2026-05-27 (체결 4건, 데모)","namu_years":[],"summary":"도미노 +500만 vs 나무증권 실측 세후 +295만 — 괴리 −205만 (세전 +305만 · 제비용 10만) [데모]","evidence":["데모 데이터: 실제 계좌 정보가 아닙니다","나무증권 실측 대조: 세후 +295만 / 세전 +305만 (제비용 10만)","대체입출고 원가처리 차이 가정(데모)"],"note":"데모용 예시입니다. 내 데이터를 불러오면 실제 실측 교차검증 결과로 바뀝니다.","namu_trades":[{"date":"2025-04-02","side":"현금매수","shares":200,"price_won":40000,"amount_won":8000000,"realized_pnl":null,"fee":null},{"date":"2025-09-10","side":"현금매수","shares":120,"price_won":38000,"amount_won":4560000,"realized_pnl":null,"fee":null},{"date":"2026-01-22","side":"현금매도","shares":100,"price_won":36000,"amount_won":3600000,"realized_pnl":1000000,"fee":37900},{"date":"2026-06-02","side":"현금매도","shares":100,"price_won":33000,"amount_won":3300000,"realized_pnl":1950000,"fee":62100}]},{"code":"900001","name":"데모조선","status":"match","verified":true,"source":"namu","severity":"ok","domino_realized_won":8000000,"adjusted_realized_won":8000000,"namu_net_won":8000000,"namu_gross_won":8000000,"namu_fee_won":0,"gap_won":0,"gap_gross_won":0,"gap_pct_of_domino":0.0,"correction_won":0,"namu_period":"2022 · 2025 · 2026 — 3개년 캡처 (데모)","namu_years":[{"year":2022,"realized_net_won":1000000,"fee_won":0,"sell_won":0,"buy_won":0},{"year":2025,"realized_net_won":3000000,"fee_won":0,"sell_won":0,"buy_won":0},{"year":2026,"realized_net_won":4000000,"fee_won":0,"sell_won":0,"buy_won":0}],"summary":"도미노 +800만 vs 나무증권 실측 세후 +800만 — 정상 일치 [데모]","evidence":["데모 데이터: 실제 계좌 정보가 아닙니다","나무증권 실측과 도미노 표시가 일치하는 종목 예시"],"note":"데모용 예시입니다. 내 데이터를 불러오면 실제 실측 교차검증 결과로 바뀝니다."}],"yearly":[{"year":2020,"buy_count":0,"sell_count":0,"buy_amount_won":0,"sell_amount_won":0,"turnover_won":0,"trade_count":0,"transfer_rows":0,"dividend_net_won":0,"dividend_gross_won":0},{"year":2021,"buy_count":2,"sell_count":1,"buy_amount_won":2000000,"sell_amount_won":1100000,"turnover_won":3100000,"trade_count":3,"transfer_rows":0,"dividend_net_won":0,"dividend_gross_won":0},{"year":2022,"buy_count":4,"sell_count":2,"buy_amount_won":6000000,"sell_amount_won":4500000,"turnover_won":10500000,"trade_count":6,"transfer_rows":0,"dividend_net_won":5000,"dividend_gross_won":5000},{"year":2023,"buy_count":5,"sell_count":3,"buy_amount_won":8000000,"sell_amount_won":6000000,"turnover_won":14000000,"trade_count":8,"transfer_rows":1,"dividend_net_won":10000,"dividend_gross_won":11800},{"year":2024,"buy_count":8,"sell_count":5,"buy_amount_won":12000000,"sell_amount_won":9000000,"turnover_won":21000000,"trade_count":13,"transfer_rows":0,"dividend_net_won":90000,"dividend_gross_won":106380},{"year":2025,"buy_count":30,"sell_count":20,"buy_amount_won":35000000,"sell_amount_won":28000000,"turnover_won":63000000,"trade_count":50,"transfer_rows":4,"dividend_net_won":150000,"dividend_gross_won":177300},{"year":2026,"buy_count":45,"sell_count":35,"buy_amount_won":55000000,"sell_amount_won":48000000,"turnover_won":103000000,"trade_count":80,"transfer_rows":6,"dividend_net_won":195000,"dividend_gross_won":222360}],"dividends":{"total_net_won":470000,"total_gross_won":546440,"app_gross_won":546440,"tax_won":76440,"effective_tax_pct":14.0,"entries":41,"first_pay_date":"2022-04-05","last_pay_date":"2026-12-10","by_year":[{"year":2020,"net_won":0,"gross_won":0,"tax_won":0,"entries":0,"return_pct":null},{"year":2021,"net_won":0,"gross_won":0,"tax_won":0,"entries":0,"return_pct":null},{"year":2022,"net_won":5000,"gross_won":5000,"tax_won":0,"entries":1,"return_pct":null},{"year":2023,"net_won":10000,"gross_won":11800,"tax_won":1800,"entries":2,"return_pct":null},{"year":2024,"net_won":90000,"gross_won":106380,"tax_won":16380,"entries":5,"return_pct":null},{"year":2025,"net_won":150000,"gross_won":177300,"tax_won":27300,"entries":13,"return_pct":null},{"year":2026,"net_won":195000,"gross_won":222360,"tax_won":27360,"entries":26,"return_pct":null}],"by_stock":[{"rank":1,"name":"데모조선","asset_type":"국내주식","entries":2,"net_won":300000,"gross_won":354600,"share_pct":63.8,"years":[2025,2026]},{"rank":2,"name":"예시에너지","asset_type":"국내주식","entries":1,"net_won":120000,"gross_won":141840,"share_pct":25.5,"years":[2026]},{"rank":3,"name":"데모 배당 ETF","asset_type":"국내ETF(분배금)","entries":6,"net_won":45000,"gross_won":45000,"share_pct":9.6,"years":[2024,2025,2026]},{"rank":4,"name":"데모 나스닥 ETF","asset_type":"국내ETF(분배금)","entries":2,"net_won":5000,"gross_won":5000,"share_pct":1.1,"years":[2025,2026]}],"by_month":[{"month":"2026-04","net_won":150000,"entries":1},{"month":"2026-12","net_won":15000,"entries":2}],"by_asset":[{"asset_type":"국내주식","entries":3,"net_won":420000,"gross_won_est":496440,"tax_won_est":76440,"share_of_net_pct":89.4},{"asset_type":"국내ETF(분배금)","entries":8,"net_won":50000,"gross_won_est":50000,"tax_won_est":0,"share_of_net_pct":10.6}],"recent3":{"years":[2024,2025,2026],"net_won":435000,"monthly_avg_won":12083,"avg_year_won":145000,"y2026_net_won":195000,"y2026_monthly_won":16250}},"stocks":[{"code":"900001","name":"데모조선","market":"KR","shares_held":500,"principal_won":50000000,"valuation_won":35000000,"current_price_won":70000,"avg_price_won":100000,"unrealized_pnl_won":-15000000,"unrealized_pct":-30.0,"realized_pnl_won":8000000,"dividend_net_won":300000,"dividend_gross_won":354600,"dividend_entries":2,"first_trade_date":"2022-03-14","last_trade_date":"2026-08-20","namu_verified":true,"namu_status":"match","namu_net_won":8000000,"has_discrepancy":false,"discrepancy_severity":null,"trade_count":7,"buy_count":4,"sell_count":3,"trades":[["2022-03-14","매수",300.0,100000.0,30000000.0],["2022-11-02","매도",-100.0,88000.0,8800000.0],["2023-04-12","매도",-50.0,82000.0,4100000.0],["2025-03-05","매수",130.0,130000.0,16900000.0],["2025-07-18","매수",120.0,110000.0,13200000.0],["2026-02-11","매도",-100.0,76000.0,7600000.0],["2026-08-20","매수",100.0,69000.0,6900000.0]],"dividends":[{"date":"2025-04-03","net_won":150000,"gross_won":177300},{"date":"2026-04-03","net_won":150000,"gross_won":177300}]},{"code":"900002","name":"예시에너지","market":"KR","shares_held":1000,"principal_won":12000000,"valuation_won":9500000,"current_price_won":9500,"avg_price_won":12000,"unrealized_pnl_won":-2500000,"unrealized_pct":-20.83,"realized_pnl_won":1200000,"dividend_net_won":120000,"dividend_gross_won":141840,"dividend_entries":1,"first_trade_date":"2023-05-02","last_trade_date":"2026-06-11","namu_verified":false,"namu_status":null,"namu_net_won":null,"has_discrepancy":false,"discrepancy_severity":null,"trade_count":4,"buy_count":2,"sell_count":2,"trades":[["2023-05-02","매수",800.0,12000.0,9600000.0],["2024-01-15","매도",-300.0,13500.0,4050000.0],["2025-04-21","매수",500.0,8200.0,4100000.0],["2026-06-11","매도",-200.0,9800.0,1960000.0]],"dividends":[{"date":"2026-03-20","net_won":120000,"gross_won":141840}]},{"code":"900003","name":"샘플모터스","market":"KR","shares_held":200,"principal_won":6000000,"valuation_won":5200000,"current_price_won":26000,"avg_price_won":30000,"unrealized_pnl_won":-800000,"unrealized_pct":-13.33,"realized_pnl_won":-500000,"dividend_net_won":0,"dividend_gross_won":0,"dividend_entries":0,"first_trade_date":"2025-01-08","last_trade_date":"2026-04-22","namu_verified":false,"namu_status":null,"namu_net_won":null,"has_discrepancy":false,"discrepancy_severity":null,"trade_count":3,"buy_count":2,"sell_count":1,"trades":[["2025-01-08","매수",200.0,30000.0,6000000.0],["2026-04-22","매도",-100.0,25500.0,2550000.0],["2026-04-29","매수",100.0,27000.0,2700000.0]],"dividends":[]},{"code":"900006","name":"예시플랫폼","market":"KR","shares_held":120,"principal_won":4800000,"valuation_won":3600000,"current_price_won":30000,"avg_price_won":40000,"unrealized_pnl_won":-1200000,"unrealized_pct":-25.0,"realized_pnl_won":5000000,"dividend_net_won":0,"dividend_gross_won":0,"dividend_entries":0,"first_trade_date":"2025-04-01","last_trade_date":"2026-05-29","namu_verified":true,"namu_status":"gap","namu_net_won":2950000,"has_discrepancy":true,"discrepancy_severity":"high","trade_count":4,"buy_count":2,"sell_count":2,"trades":[["2025-04-01","매수",200.0,40000.0,8000000.0],["2025-09-09","매수",120.0,38000.0,4560000.0],["2026-01-20","매도",-100.0,36000.0,3600000.0],["2026-05-29","매도",-100.0,33000.0,3300000.0]],"dividends":[]},{"code":"900010","name":"데모 배당 ETF","market":"ETF","shares_held":300,"principal_won":3150000,"valuation_won":3360000,"current_price_won":11200,"avg_price_won":10500,"unrealized_pnl_won":210000,"unrealized_pct":6.67,"realized_pnl_won":0,"dividend_net_won":45000,"dividend_gross_won":45000,"dividend_entries":6,"first_trade_date":"2024-02-19","last_trade_date":"2026-10-15","namu_verified":false,"namu_status":null,"namu_net_won":null,"has_discrepancy":false,"discrepancy_severity":null,"trade_count":3,"buy_count":3,"sell_count":0,"trades":[["2024-02-19","매수",100.0,10200.0,1020000.0],["2025-03-10","매수",100.0,10500.0,1050000.0],["2026-01-14","매수",100.0,10800.0,1080000.0]],"dividends":[{"date":"2024-06-10","net_won":5000,"gross_won":5000},{"date":"2024-12-10","net_won":5000,"gross_won":5000},{"date":"2025-06-10","net_won":8000,"gross_won":8000},{"date":"2025-12-10","net_won":8000,"gross_won":8000},{"date":"2026-06-10","net_won":9000,"gross_won":9000},{"date":"2026-12-10","net_won":10000,"gross_won":10000}]},{"code":"900011","name":"데모 나스닥 ETF","market":"ETF","shares_held":100,"principal_won":2000000,"valuation_won":2200000,"current_price_won":22000,"avg_price_won":20000,"unrealized_pnl_won":200000,"unrealized_pct":10.0,"realized_pnl_won":0,"dividend_net_won":5000,"dividend_gross_won":5000,"dividend_entries":2,"first_trade_date":"2024-02-19","last_trade_date":"2026-10-15","namu_verified":false,"namu_status":null,"namu_net_won":null,"has_discrepancy":false,"discrepancy_severity":null,"trade_count":2,"buy_count":2,"sell_count":0,"trades":[["2024-02-19","매수",60.0,19500.0,1170000.0],["2025-05-12","매수",40.0,20750.0,830000.0]],"dividends":[{"date":"2025-12-15","net_won":2000,"gross_won":2000},{"date":"2026-12-15","net_won":3000,"gross_won":3000}]},{"code":"900004","name":"샘플반도체","market":"KR","shares_held":1,"principal_won":80000,"valuation_won":55000,"current_price_won":55000,"avg_price_won":80000,"unrealized_pnl_won":-25000,"unrealized_pct":-31.25,"realized_pnl_won":3000000,"dividend_net_won":0,"dividend_gross_won":0,"dividend_entries":0,"first_trade_date":"2025-06-03","last_trade_date":"2026-02-10","namu_verified":false,"namu_status":null,"namu_net_won":null,"has_discrepancy":false,"discrepancy_severity":null,"trade_count":3,"buy_count":1,"sell_count":1,"trades":[["2025-06-03","매수",100.0,80000.0,8000000.0],["2025-11-20","매도",-99.0,62000.0,6138000.0],["2026-02-10","대체입고",0.0,0.0,0.0]],"dividends":[]},{"code":"900005","name":"데모게임즈","market":"KR","shares_held":1,"principal_won":50000,"valuation_won":62000,"current_price_won":62000,"avg_price_won":50000,"unrealized_pnl_won":12000,"unrealized_pct":24.0,"realized_pnl_won":-400000,"dividend_net_won":0,"dividend_gross_won":0,"dividend_entries":0,"first_trade_date":"2025-09-12","last_trade_date":"2026-01-19","namu_verified":false,"namu_status":null,"namu_net_won":null,"has_discrepancy":false,"discrepancy_severity":null,"trade_count":2,"buy_count":1,"sell_count":1,"trades":[["2025-09-12","매수",50.0,50000.0,2500000.0],["2026-01-19","매도",-49.0,58000.0,2842000.0]],"dividends":[]}],"patterns":{"concentration":{"top6_share_pct":99.8,"top6_principal_won":77950000,"total_principal_won":78080000,"top":[{"code":"900001","name":"데모조선","principal_won":50000000,"valuation_won":35000000,"share_pct":64.0},{"code":"900002","name":"예시에너지","principal_won":12000000,"valuation_won":9500000,"share_pct":15.4},{"code":"900003","name":"샘플모터스","principal_won":6000000,"valuation_won":5200000,"share_pct":7.7},{"code":"900006","name":"예시플랫폼","principal_won":4800000,"valuation_won":3600000,"share_pct":6.1},{"code":"900010","name":"데모 배당 ETF","principal_won":3150000,"valuation_won":3360000,"share_pct":4.0},{"code":"900011","name":"데모 나스닥 ETF","principal_won":2000000,"valuation_won":2200000,"share_pct":2.6},{"code":"900004","name":"샘플반도체","principal_won":80000,"valuation_won":55000,"share_pct":0.1},{"code":"900005","name":"데모게임즈","principal_won":50000,"valuation_won":62000,"share_pct":0.1}]},"turnover":{"y2025_won":63000000,"y2026_won":103000000,"sum_2y_won":166000000,"total_won":214600000,"share_2y_pct":77.4,"trades_2y":130,"trades_total":166,"trades_2y_pct":78.3,"sell_2y_won":76000000,"est_cost_rate_pct":0.18,"est_cost_won":136800,"est_cost_basis":"데모: 매도금액 × 0.18%"},"stop_loss_reentry":{"count":2,"cases":[{"name":"예시에너지","code":"900002","sell_date":"2024-01-15","sell_price_won":8200,"sell_loss_pct":-18.0,"buy_date":"2025-04-21","buy_price_won":14500,"ratio":1.77},{"name":"데모조선","code":"900001","sell_date":"2023-04-12","sell_price_won":82000,"sell_loss_pct":-18.0,"buy_date":"2025-03-05","buy_price_won":130000,"ratio":1.59}]},"high_price_chasing":{"share_85_pct":38.2,"share_95_pct":12.4,"total_buy_won":118000000,"top":[{"name":"데모조선","code":"900001","share_85_pct":55.0,"buy_amount_won":57000000,"high_amount_won":31350000,"max_buy_price_won":130000,"current_price_won":70000},{"name":"예시에너지","code":"900002","share_85_pct":12.0,"buy_amount_won":12000000,"high_amount_won":1440000,"max_buy_price_won":12000,"current_price_won":9500},{"name":"예시플랫폼","code":"900006","share_85_pct":80.0,"buy_amount_won":8000000,"high_amount_won":6400000,"max_buy_price_won":40000,"current_price_won":30000}]},"etf_vs_single":{"etf":{"count":2,"principal_won":5150000,"valuation_won":5560000,"unrealized_pnl_won":410000,"unrealized_pct":7.96},"single":{"count":6,"principal_won":72930000,"valuation_won":53417000,"unrealized_pnl_won":-19513000,"unrealized_pct":-26.76},"etf_list":[{"name":"데모 배당 ETF","principal_won":3150000,"valuation_won":3360000,"unrealized_pnl_won":210000,"unrealized_pct":6.67},{"name":"데모 나스닥 ETF","principal_won":2000000,"valuation_won":2200000,"unrealized_pnl_won":200000,"unrealized_pct":10.0}],"one_share":{"count":2,"count_one":2,"count_fractional":0,"names":["샘플반도체","데모게임즈"]}}},"realized_by_stock":[{"rank":1,"name":"데모조선","avg_sell_price_won":87000,"realized_pnl_won":8000000,"return_pct":12.4},{"rank":2,"name":"예시플랫폼","avg_sell_price_won":34500,"realized_pnl_won":5000000,"return_pct":8.2},{"rank":3,"name":"샘플반도체","avg_sell_price_won":62000,"realized_pnl_won":3000000,"return_pct":21.0},{"rank":4,"name":"예시에너지","avg_sell_price_won":13500,"realized_pnl_won":1200000,"return_pct":5.5},{"rank":5,"name":"데모소재","avg_sell_price_won":21000,"realized_pnl_won":420000,"return_pct":2.1},{"rank":6,"name":"샘플물류","avg_sell_price_won":15400,"realized_pnl_won":90000,"return_pct":0.6},{"rank":7,"name":"데모바이오","avg_sell_price_won":11800,"realized_pnl_won":-350000,"return_pct":-4.2},{"rank":8,"name":"데모게임즈","avg_sell_price_won":58000,"realized_pnl_won":-400000,"return_pct":-6.8},{"rank":9,"name":"샘플모터스","avg_sell_price_won":25500,"realized_pnl_won":-500000,"return_pct":-9.1},{"rank":10,"name":"예시배터리","avg_sell_price_won":31000,"realized_pnl_won":-900000,"return_pct":-14.5},{"rank":11,"name":"샘플바이오","avg_sell_price_won":14200,"realized_pnl_won":-1500000,"return_pct":-22.0},{"rank":12,"name":"데모레버리지","avg_sell_price_won":22000,"realized_pnl_won":-2300000,"return_pct":-31.4}]};
const LS_KEY = 'investMirrorData.v1';

let data = DEMO;
const state = {
  tab: 1,
  scoreMode: 'app',
  realizedMode: 'top',
  realizedQuery: '',
  realizedLimit: 30,
  timelineCode: null,
  timelineLimit: 40,
  simCode: null,
  simAddMan: 0,
  simTarget: null,
};

/* ---------------- 유틸 ---------------- */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function won(n) {
  const v = Math.round(Number(n) || 0);
  return (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('ko-KR') + '원';
}
function kor(n, opts = {}) {
  const num = Number(n) || 0;
  const sign = num > 0 ? (opts.sign ? '+' : '') : num < 0 ? '−' : '';
  let a = Math.abs(Math.round(num));
  if (a >= 100000000) {
    let eok = Math.floor(a / 1e8);
    let man = Math.round((a % 1e8) / 1e4);
    if (man === 10000) { eok += 1; man = 0; }
    return sign + eok + '억' + (man ? ' ' + man.toLocaleString('ko-KR') + '만' : '');
  }
  if (a >= 10000) return sign + Math.round(a / 1e4).toLocaleString('ko-KR') + '만';
  return sign + a.toLocaleString('ko-KR');
}
function pctS(x, digits = 2) {
  const num = Number(x) || 0;
  return (num > 0 ? '+' : num < 0 ? '−' : '') + Math.abs(num).toFixed(digits) + '%';
}
function cls(n) { return n > 0 ? 'up' : n < 0 ? 'down' : ''; }
function fmtShares(x) {
  const num = Number(x) || 0;
  if (Math.abs(num - Math.round(num)) < 1e-9) return Math.round(num).toLocaleString('ko-KR');
  return num.toLocaleString('ko-KR', { maximumFractionDigits: 5 });
}
function assetTag(m) { return m === 'KR' ? '국내주식' : m === 'ETF' ? 'ETF' : m === 'US' ? '해외주식' : String(m || ''); }
function isValidBundle(d) {
  return !!(d && typeof d === 'object' && d.meta && d.meta.app === 'invest-mirror' && Array.isArray(d.stocks) && d.stocks.length && d.portfolio && d.portfolio.app && d.portfolio.adjusted && Array.isArray(d.namu_verified) && d.dividends && d.patterns && Array.isArray(d.realized_by_stock));
}
let toastTimer = null;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

/* ---------------- SVG 막대 차트 ---------------- */
function svgBarChart(items, opts = {}) {
  const W = 340, H = 178, padT = 24, padB = 24, padX = 6;
  const areaH = H - padT - padB;
  const totals = items.map((it) => (it.net != null ? it.net + (it.tax || 0) : (it.value || 0)));
  const max = Math.max(...totals, 1e-9);
  const slot = (W - padX * 2) / Math.max(items.length, 1);
  const bw = Math.min(opts.barW || 30, slot * 0.56);
  const baseY = padT + areaH;
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || '차트')}">`;
  s += `<line x1="${padX}" y1="${baseY}" x2="${W - padX}" y2="${baseY}" stroke="#E5E8EB" stroke-width="1"/>`;
  items.forEach((it, i) => {
    const cx = padX + slot * i + slot / 2;
    const totalV = totals[i];
    const ht = totalV > 0 ? Math.max(3, (totalV / max) * areaH) : 0;
    const y = baseY - ht;
    const x = cx - bw / 2;
    if (it.net != null) {
      const hn = it.net > 0 ? Math.max(2, (it.net / max) * areaH) : 0;
      s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${ht.toFixed(1)}" rx="5" fill="${it.color || '#DCE3EB'}"/>`;
      if (hn > 0) s += `<rect x="${x.toFixed(1)}" y="${(baseY - hn).toFixed(1)}" width="${bw.toFixed(1)}" height="${hn.toFixed(1)}" rx="5" fill="${it.netColor || '#00B876'}"/>`;
    } else if (totalV > 0) {
      s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${ht.toFixed(1)}" rx="5" fill="${it.color || '#3182F6'}"/>`;
    } else {
      s += `<rect x="${x.toFixed(1)}" y="${baseY - 2}" width="${bw.toFixed(1)}" height="2" rx="1" fill="#E5E8EB"/>`;
    }
    if (it.valueLabel) {
      s += `<text x="${cx.toFixed(1)}" y="${Math.max(11, y - 6).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6B7684">${esc(it.valueLabel)}</text>`;
    }
    s += `<text x="${cx.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="10" fill="#8B95A1">${esc(it.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

/* ---------------- 헤더 / 탭바 ---------------- */
function renderHeader() {
  const isDemo = data === DEMO;
  $('#basisLine').textContent = isDemo ? '익명 데모 데이터 (샘플)' : `내 데이터 · 기준일 ${data.meta.basis_date || '-'}`;
  $('#demoBanner').classList.toggle('hidden', !isDemo);
}
function renderTabbar() {
  $$('#tabbar .tab-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.tab) === state.tab));
}

function renderMain() {
  const main = $('#main');
  if (state.tab === 1) { main.innerHTML = tab1HTML(); attachTab1(); }
  else if (state.tab === 2) { main.innerHTML = tab2HTML(); attachTab2(); }
  else if (state.tab === 3) { main.innerHTML = tab3HTML(); attachTab3(); }
  else { main.innerHTML = tab4HTML(); attachTab4(); }
}
function switchTab(tab) {
  state.tab = tab;
  renderTabbar();
  renderMain();
  window.scrollTo(0, 0);
}

/* ================= 탭 1: 진짜 성적표 ================= */
function tab1HTML() {
  const p = data.portfolio, app = p.app, adj = p.adjusted, imp = p.implied;
  const isAdj = state.scoreMode === 'adjusted';
  const total = isAdj ? adj.total_pnl_won : app.total_pnl_won;
  const real = isAdj ? adj.realized_pnl_won : app.realized_pnl_won;
  const div = isAdj ? adj.dividend_net_won : app.dividend_gross_won;
  const gapVsApp = adj.gap_vs_app_won;

  const yearlyTrades = data.yearly.filter((y) => y.turnover_won > 0);
  const turnoverChart = svgBarChart(yearlyTrades.map((y) => ({
    label: String(y.year),
    value: y.turnover_won / 1e8,
    valueLabel: (y.turnover_won / 1e8).toFixed(1),
    color: y.year >= 2025 ? '#3182F6' : '#B9D4FB',
  })), { aria: '연도별 매매 회전액 막대그래프' });

  const divChart = svgBarChart(data.dividends.by_year.map((d) => ({
    label: String(d.year),
    net: d.net_won / 1e4,
    tax: Math.max(0, d.gross_won - d.net_won) / 1e4,
    valueLabel: Math.round(d.net_won / 1e4).toLocaleString('ko-KR'),
    color: '#DCE3EB',
    netColor: '#00B876',
  })), { aria: '연도별 세후 배당 막대그래프' });

  const t = data.patterns.turnover;
  const nvList = data.namu_verified || [];
  const nvRows = nvList.map((d) => {
    const isGap = d.status === 'gap';
    return `
    <div class="disc-row">
      <div style="min-width:0">
        <div class="disc-name">${esc(d.name)} <span class="sev ${isGap ? 'sev-high' : 'sev-ok'}">${isGap ? '괴리 확인' : '정상 일치'}</span></div>
        <div class="disc-meta">도미노 ${won(d.domino_realized_won)} · 나무증권 실측 ${won(d.namu_net_won)}${isGap ? ' (세후)' : ' (4개년)'}</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex:none">
        <span class="disc-gap ${isGap ? 'down' : 'ok'}">${isGap ? won(d.correction_won != null ? d.correction_won : -d.gap_won) : '일치'}</span>
        <button type="button" class="disc-go" data-jump="${esc(d.code)}">보기</button>
      </div>
    </div>`;
  }).join('');

  const gaugePct = imp.principal_won > 0 ? Math.min(100, Math.max(0, (imp.valuation_won / imp.principal_won) * 100)) : 0;

  return `
  <div class="tab-head"><h2>진짜 성적표</h2><p>도미노·나무증권 5년 기록 · 기준일 ${esc(data.meta.basis_date || '-')}</p></div>

  <section class="card hero">
    <div class="seg" id="scoreSeg">
      <button type="button" data-mode="app" class="${!isAdj ? 'active' : ''}">앱 표시 그대로</button>
      <button type="button" data-mode="adjusted" class="${isAdj ? 'active' : ''}">실측 보정(나무·세후)</button>
    </div>
    <div class="hero-label">${isAdj ? '실측 보정 누적손익 · 나무증권 실측 실현 + 세후 배당' : '앱 표시 누적손익 · 도미노 화면 그대로'}</div>
    <div class="hero-num ${cls(total)}">${kor(total, { sign: true })}<span class="unit">원</span></div>
    <div class="hero-sub">${won(total)}</div>
    <span class="hero-pill ${isAdj ? 'adj' : ''}">${isAdj
      ? `앱 표시보다 ${won(gapVsApp)} · 실측 괴리 ${won(adj.gap_from_verified_won != null ? adj.gap_from_verified_won : adj.gap_from_reconcile_won)} · 배당 원천징수 ${won(-Math.abs(adj.dividend_tax_won))}`
      : `도미노 표시 합계 · 수익률 ${app.total_pct}%`}</span>
    <div class="rows">
      <div class="row"><span class="rl">평가손익</span><span class="rv ${cls(app.unrealized_pnl_won)}">${kor(app.unrealized_pnl_won, { sign: true })}원<small>${app.unrealized_pct}% · 평가 ${won(imp.valuation_won)}</small></span></div>
      <div class="row"><span class="rl">실현수익${isAdj ? ' <span class="badge">보정</span>' : ''}</span><span class="rv ${cls(real)}">${kor(real, { sign: true })}원<small>${isAdj ? `도미노 표시 ${kor(app.realized_pnl_won, { sign: true })}원` : `도미노 표시 · ${app.realized_pct}%`}</small></span></div>
      <div class="row"><span class="rl">${isAdj ? '배당금 (세후 실수령)' : '배당금 (세전)'}</span><span class="rv green">${kor(div, { sign: true })}원<small>${isAdj ? `세전 ${kor(data.dividends.total_gross_won)}원 · 원천징수 ${kor(data.dividends.tax_won)}원` : `앱 표시 배당 · ${app.dividend_pct}%`}</small></span></div>
      <div class="row total"><span class="rl">합계</span><span class="rv ${cls(total)}">${kor(total, { sign: true })}원</span></div>
    </div>
  </section>

  <section class="card">
    <div class="card-title">평가 · 실현 · 배당 3단 구조</div>
    <div class="tiles">
      <div class="tile"><div class="tl">평가손익</div><div class="tv ${cls(app.unrealized_pnl_won)}">${kor(app.unrealized_pnl_won, { sign: true })}</div><div class="ts">${app.unrealized_pct}%</div></div>
      <div class="tile"><div class="tl">실현수익</div><div class="tv ${cls(real)}">${kor(real, { sign: true })}</div><div class="ts">${isAdj ? '실측 보정' : '도미노 표시'}</div></div>
      <div class="tile"><div class="tl">${isAdj ? '세후 배당' : '세전 배당'}</div><div class="tv green">${kor(div, { sign: true })}</div><div class="ts">${isAdj ? '실수령' : '원천징수 전'}</div></div>
    </div>
    <div class="gauge-wrap">
      <div class="gauge"><div class="gauge-fill" style="width:${gaugePct.toFixed(1)}%"></div></div>
      <div class="gauge-labels"><span>원금 <b>${kor(imp.principal_won)}원</b></span><span>현재 평가 <b>${kor(imp.valuation_won)}원</b></span></div>
    </div>
    <div class="breakeven">
      <div class="bl">지금 평가금액이<br>본전(원금)이 되려면</div>
      <div class="bv">+${Number(imp.breakeven_rise_pct).toFixed(1)}%</div>
    </div>
    <div class="card-note">원금 ${won(imp.principal_won)} · 평가금액 ${won(imp.valuation_won)} · 상세 ${p.detail.count}종목 합산과 앱 전체 표시 차이는 반올림 수준.</div>
  </section>

  <section class="card">
    <div class="section-head"><div class="card-title">연도별 매매 회전액</div><span class="badge">단위: 억 원</span></div>
    ${turnoverChart}
    <div class="card-sub">5년 총 회전 <b>${(t.total_won / 1e8).toFixed(1)}억</b> · 2025~2026년에 <b>${t.share_2y_pct}%</b> 집중 (2025년 ${(t.y2025_won / 1e8).toFixed(1)}억 → 2026년 ${(t.y2026_won / 1e8).toFixed(1)}억)</div>
  </section>

  <section class="card">
    <div class="section-head"><div class="card-title">연도별 배당 추이</div><span class="badge">단위: 만 원 · 세후</span></div>
    ${divChart}
    <div class="legend"><span><i style="background:#00B876"></i>세후 실수령</span><span><i style="background:#DCE3EB"></i>원천징수(세전−세후)</span></div>
    <div class="card-sub">세전 <b>${kor(data.dividends.total_gross_won)}원</b> · 세후 <b>${kor(data.dividends.total_net_won)}원</b> · 원천징수 <b>${kor(data.dividends.tax_won)}원</b> (유효세율 ${data.dividends.effective_tax_pct}%)</div>
  </section>

  <section class="card">
    <div class="section-head"><div class="card-title">🔍 증권사(나무증권) 실측 교차검증</div><span class="badge">${nvList.length}종목</span></div>
    <div class="disc-list">${nvRows || '<div class="empty">실측 대조 완료 종목이 없어요</div>'}</div>
    <div class="card-sub">나무증권 종목별 매매내역 캡처로 직접 대조한 종목만 표시해요. 보정은 실측 괴리가 확인된 종목에만 반영하고, 정상 일치 종목은 괴리 보정에서 제외해요. 근거는 타임라인에서 볼 수 있어요.</div>
  </section>
  <div class="card-note" style="padding:0 6px 10px">데이터 출처: 도미노 앱 분석·종목상세·배당 캡처, 나무증권 매매내역, 통합 거래 ${data.yearly.reduce((a, y) => a + y.trade_count, 0).toLocaleString()}건. 모든 수치는 캡처 판독값이며 투자 조언이 아니에요.</div>`;
}
function attachTab1() {
  $$('#scoreSeg button').forEach((b) => {
    b.onclick = () => { state.scoreMode = b.dataset.mode; renderMain(); };
  });
  $$('.disc-go').forEach((b) => {
    b.onclick = () => {
      state.timelineCode = b.dataset.jump;
      state.timelineLimit = 40;
      switchTab(3);
    };
  });
}

/* ================= 탭 2: 메타인지 거울 ================= */
function tab2HTML() {
  const pat = data.patterns;
  const c = pat.concentration, t = pat.turnover, sl = pat.stop_loss_reentry, hp = pat.high_price_chasing, evs = pat.etf_vs_single;
  const maxShare = Math.max(...c.top.map((x) => x.share_pct), 1);

  const topBars = c.top.map((x, i) => `
    <div class="hbar-row" title="원금 ${won(x.principal_won)} · 평가 ${won(x.valuation_won)}">
      <div class="hbar-name">${esc(x.name)}</div>
      <div class="hbar-track"><div class="hbar-fill ${i >= 6 ? 'soft' : ''}" style="width:${Math.max(2, (x.share_pct / maxShare) * 100).toFixed(1)}%"></div></div>
      <div class="hbar-val">${x.share_pct}%</div>
    </div>`).join('');

  const slItems = sl.cases.slice(0, 3).map((x) => `
    <div class="pat-item"><b>${esc(x.name)}</b> ${esc(x.sell_date)} ${won(x.sell_price_won)}(${x.sell_loss_pct}%) 손절 <span class="arrow">→</span> ${esc(x.buy_date)} ${won(x.buy_price_won)} 재진입 <b class="up">${x.ratio}배</b></div>`).join('');

  const hpItems = hp.top.slice(0, 3).map((x) => `
    <div class="pat-item"><b>${esc(x.name)}</b> 매수금액의 ${x.share_85_pct}%가 최고가 85% 이상 <span class="arrow">·</span> 기간 최고 ${won(x.max_buy_price_won)} → 현재 ${won(x.current_price_won)}</div>`).join('');

  const e = evs.etf, si = evs.single, one = evs.one_share;

  const rz = data.realized_by_stock;
  const win = rz.filter((x) => x.realized_pnl_won > 0);
  const lose = rz.filter((x) => x.realized_pnl_won < 0);
  const winSum = win.reduce((a, x) => a + x.realized_pnl_won, 0);
  const loseSum = lose.reduce((a, x) => a + x.realized_pnl_won, 0);

  return `
  <div class="tab-head"><h2>메타인지 거울</h2><p>5년 기록이 비춰주는 나의 매매 습관</p></div>

  <section class="card">
    <div class="card-title">쏠림도</div>
    <div class="big-pct"><b>${c.top6_share_pct}%</b><span>원금 상위 6종목이 전체 원금의 ${c.top6_share_pct}%<br>(${kor(c.top6_principal_won)}원 / ${kor(c.total_principal_won)}원)</span></div>
    <div class="hbar-list">${topBars}</div>
    <div class="card-sub">원금 상위 10종목 비중. 조선·기자재·에너지 계열에 원금이 몰려 있어요.</div>
  </section>

  <section class="card">
    <div class="card-title">4대 패턴 진단</div>

    <div class="pat">
      <div class="pat-head"><div class="pat-num">1</div><div class="pat-title">저점 손절 후 고가 재진입</div></div>
      <div class="pat-big">${sl.count}개 종목<small>손실 매도 뒤 더 비싸게 다시 샀어요</small></div>
      <div class="pat-body">손실 보고 판 가격보다 높은 가격에서 재진입한 사례. 싸게 팔고 비싸게 되사면 평단이 위로 올라가요.</div>
      <div class="pat-list">${slItems}</div>
    </div>

    <div class="pat">
      <div class="pat-head"><div class="pat-num">2</div><div class="pat-title">2025~2026 회전율 폭발</div></div>
      <div class="pat-big">${(t.sum_2y_won / 1e8).toFixed(1)}억<small>2025~2026 회전 · 5년 전체의 ${t.share_2y_pct}%</small></div>
      <div class="pat-body">2025년 ${(t.y2025_won / 1e8).toFixed(1)}억 + 2026년 ${(t.y2026_won / 1e8).toFixed(1)}억 · 실제 매매 ${t.trades_2y.toLocaleString()}건(${t.trades_2y_pct}%). 매도금액 ${(t.sell_2y_won / 1e8).toFixed(1)}억에 제비용률 ${t.est_cost_rate_pct}%를 적용한 추정 거래비용은 약 <b>${kor(t.est_cost_won)}원</b>.</div>
      <div class="pat-list"><div class="pat-item">${esc(t.est_cost_basis)}</div></div>
    </div>

    <div class="pat">
      <div class="pat-head"><div class="pat-num">3</div><div class="pat-title">고점 추격 매수 구간</div></div>
      <div class="pat-big">${hp.share_85_pct}%<small>매수금액이 기간 최고가의 85% 이상 가격대에서 체결</small></div>
      <div class="pat-body">최고가의 95% 이상에서 산 비중도 ${hp.share_95_pct}%. 고점 부근 추격 매수가 많은 종목은?</div>
      <div class="pat-list">${hpItems}</div>
    </div>

    <div class="pat">
      <div class="pat-head"><div class="pat-num">4</div><div class="pat-title">개별주 vs 적립식 ETF 4종</div></div>
      <div class="pat-big">개별주 ${pctS(si.unrealized_pct, 1)}<small>vs ETF 4종 ${pctS(e.unrealized_pct, 1)}</small></div>
      <div class="vs">
        <div class="vs-box win">
          <div class="vl">적립식 ETF 4종</div>
          <div class="vv ${cls(e.unrealized_pnl_won)}">${kor(e.unrealized_pnl_won, { sign: true })}원</div>
          <div class="vs2">원금 ${kor(e.principal_won)} → ${kor(e.valuation_won)} · ${pctS(e.unrealized_pct, 1)}</div>
        </div>
        <div class="vs-box">
          <div class="vl">개별주 ${si.count}종목</div>
          <div class="vv ${cls(si.unrealized_pnl_won)}">${kor(si.unrealized_pnl_won, { sign: true })}원</div>
          <div class="vs2">원금 ${kor(si.principal_won)} → ${kor(si.valuation_won)} · ${pctS(si.unrealized_pct, 1)}</div>
        </div>
      </div>
      <div class="pat-body">1주(또는 소수점)만 남긴 종목 <b>${one.count}개</b> (1주 ${one.count_one} + 소수점 ${one.count_fractional}). 거의 다 팔고 끝자리만 남기는 습관이 이어지고 있어요.</div>
      <div class="pat-list">${evs.etf_list.map((x) => `<div class="pat-item"><b>${esc(x.name)}</b> 원금 ${kor(x.principal_won)} → ${kor(x.valuation_won)} <b class="${cls(x.unrealized_pnl_won)}">${pctS(x.unrealized_pct, 1)}</b></div>`).join('')}</div>
    </div>
  </section>

  <section class="card">
    <div class="section-head"><div class="card-title">${rz.length}종목 실현손익</div><span class="badge">도미노 5년 누적</span></div>
    <div class="card-sub">이익 ${win.length}종목 <b class="up">${kor(winSum, { sign: true })}원</b> · 손실 ${lose.length}종목 <b class="down">${kor(loseSum, { sign: true })}원</b></div>
    <input class="search" id="rzSearch" type="search" placeholder="종목명 검색" value="${esc(state.realizedQuery)}" autocomplete="off">
    <div class="seg rz-tools" id="rzSeg">
      <button type="button" data-mode="top" class="${state.realizedMode === 'top' ? 'active' : ''}">TOP 이익</button>
      <button type="button" data-mode="bottom" class="${state.realizedMode === 'bottom' ? 'active' : ''}">BOTTOM 손실</button>
      <button type="button" data-mode="all" class="${state.realizedMode === 'all' ? 'active' : ''}">전체 순위</button>
    </div>
    <div class="rz-count" id="rzCount"></div>
    <div id="rzList"></div>
    <button type="button" class="btn btn-soft btn-block more-btn" id="rzMore">더 보기</button>
  </section>`;
}

function renderRealizedList() {
  const el = $('#rzList');
  if (!el) return;
  let arr = data.realized_by_stock.slice();
  const q = state.realizedQuery.trim().toLowerCase();
  if (q) arr = arr.filter((x) => String(x.name).toLowerCase().includes(q));
  if (state.realizedMode === 'top') arr.sort((a, b) => b.realized_pnl_won - a.realized_pnl_won);
  else if (state.realizedMode === 'bottom') arr.sort((a, b) => a.realized_pnl_won - b.realized_pnl_won);
  else arr.sort((a, b) => a.rank - b.rank);

  const total = arr.length;
  const shown = arr.slice(0, state.realizedLimit);
  el.innerHTML = shown.map((x) => `
    <div class="rrow">
      <div class="rank">${x.rank}</div>
      <div style="min-width:0">
        <div class="rname">${esc(x.name)}</div>
        <div class="rsub">평균 매도가 ${x.avg_sell_price_won != null ? won(x.avg_sell_price_won) : '-'} · 수익률 ${x.return_pct != null ? pctS(x.return_pct, 1) : '-'}</div>
      </div>
      <div class="ramt ${cls(x.realized_pnl_won)}">${kor(x.realized_pnl_won, { sign: true })}원</div>
    </div>`).join('') || '<div class="empty">검색 결과가 없어요</div>';
  $('#rzCount').textContent = `${total}종목 중 ${Math.min(shown.length, total)}개 표시`;
  $('#rzMore').classList.toggle('hidden', shown.length >= total);
}

function attachTab2() {
  $$('#rzSeg button').forEach((b) => {
    b.onclick = () => {
      state.realizedMode = b.dataset.mode;
      state.realizedLimit = 30;
      $$('#rzSeg button').forEach((x) => x.classList.toggle('active', x === b));
      renderRealizedList();
    };
  });
  const search = $('#rzSearch');
  if (search) search.oninput = () => { state.realizedQuery = search.value; state.realizedLimit = 30; renderRealizedList(); };
  const more = $('#rzMore');
  if (more) more.onclick = () => { state.realizedLimit += 40; renderRealizedList(); };
  renderRealizedList();
}

/* ================= 탭 3: 종목별 타임라인 ================= */
function buyBands(trades) {
  const buys = trades.filter((t) => t[1] === '매수');
  if (!buys.length) return { buys: 0, bands: [] };
  const prices = buys.map((t) => t[3]);
  const min = Math.min(...prices), max = Math.max(...prices);
  const B = 5;
  const buckets = Array.from({ length: B }, () => ({ amount: 0, count: 0 }));
  buys.forEach((t) => {
    const idx = max === min ? 0 : Math.min(B - 1, Math.floor(((t[3] - min) / (max - min)) * B));
    buckets[idx].amount += t[4];
    buckets[idx].count += 1;
  });
  const step = (max - min) / B;
  const bands = [];
  for (let i = B - 1; i >= 0; i--) {
    const b = buckets[i];
    if (!b.count) continue;
    bands.push({ lo: Math.round(min + step * i), hi: Math.round(min + step * (i + 1)), same: max === min, amount: b.amount, count: b.count });
  }
  return { buys: buys.length, bands };
}

function tlRow(e) {
  const d = esc(String(e.date).slice(5).replace('-', '.'));
  if (e.kind === '배당') {
    return `<div class="tl-item">
      <div class="tl-date">${d}</div>
      <div class="tl-mid"><span class="chip chip-div">배당</span><span class="tl-detail">세후 ${won(e.net)} · 세전 ${won(e.gross)}</span></div>
      <div class="tl-amt green">+${won(e.net)}</div>
    </div>`;
  }
  const isBuy = e.kind === '매수', isSell = e.kind === '매도';
  const chip = isBuy ? 'chip-buy' : isSell ? 'chip-sell' : 'chip-tr';
  const c = isBuy ? 'up' : isSell ? 'down' : 'tert';
  const sign = e.shares > 0 ? '+' : e.shares < 0 ? '−' : '';
  return `<div class="tl-item">
    <div class="tl-date">${d}</div>
    <div class="tl-mid"><span class="chip ${chip}">${esc(e.kind)}</span><span class="tl-detail">${sign}${fmtShares(Math.abs(e.shares))}주${e.price ? ' × ' + won(e.price) : ''}</span></div>
    <div class="tl-amt ${c}">${e.amount ? won(e.amount) : '—'}</div>
  </div>`;
}

function tab3HTML() {
  const stocks = data.stocks;
  if (!stocks.some((s) => s.code === state.timelineCode)) state.timelineCode = stocks[0].code;
  const s = stocks.find((x) => x.code === state.timelineCode);
  const disc = (data.discrepancies || []).find((d) => d.code === s.code);
  const nv = (data.namu_verified || []).find((d) => d.code === s.code);

  const opts = stocks.map((x) => `<option value="${esc(x.code)}" ${x.code === s.code ? 'selected' : ''}>${x.has_discrepancy ? '⚠️ ' : (x.namu_status === 'match' ? '✅ ' : '')}${esc(x.name)} · ${assetTag(x.market)}</option>`).join('');

  const { buys, bands } = buyBands(s.trades);
  const maxBand = Math.max(...bands.map((b) => b.amount), 1);
  const bandRows = bands.map((b, i) => `
    <div class="conc-row">
      <div class="conc-top">
        <span class="conc-range">${b.same ? won(b.lo) : won(b.lo) + ' ~ ' + won(b.hi)}</span>
        <span class="conc-amt">${kor(b.amount)}원 · ${b.count}건</span>
      </div>
      <div class="conc-track"><div class="conc-fill ${i === 0 ? '' : 'soft'}" style="width:${Math.max(3, (b.amount / maxBand) * 100).toFixed(1)}%"></div></div>
    </div>`).join('');

  const ev = [];
  s.trades.forEach((t) => ev.push({ date: t[0], kind: t[1], shares: t[2], price: t[3], amount: t[4] }));
  s.dividends.forEach((d) => ev.push({ date: d.date, kind: '배당', net: d.net_won, gross: d.gross_won }));
  ev.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const shown = ev.slice(0, state.timelineLimit);

  let warnHTML = '';
  if (disc) {
    warnHTML = `
    <section class="warn">
      <div class="warn-title">⚠️ 나무증권 실측 교차검증 — ${esc(disc.name)} (괴리 확인)</div>
      <div class="warn-body">${esc(disc.summary)}</div>
      <div class="cmp-box">
        <div class="cmp-line"><span>도미노 표시 실현</span><b>${won(disc.domino_realized_won)}</b></div>
        ${disc.namu_net_won != null ? `<div class="cmp-line"><span>나무증권 실측 세후</span><b>${won(disc.namu_net_won)}</b></div>
        <div class="cmp-line"><span>실측 괴리 (도미노 − 나무)</span><b class="${disc.gap_won > 0 ? 'up' : 'down'}">${won(disc.gap_won)}</b></div>
        <div class="cmp-line"><span>나무증권 세전 (제비용 ${won(disc.namu_fee_won || 0)})</span><b>${won(disc.namu_gross_won)}</b></div>
        ${disc.gap_gross_won != null ? `<div class="cmp-line"><span>세전 기준 괴리</span><b>${won(disc.gap_gross_won)}</b></div>` : ''}` : `<div class="cmp-line"><span>실측 보정 실현</span><b>${won(disc.adjusted_realized_won)}</b></div>`}
      </div>
      <ul>${(disc.evidence || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="basis-note">${esc(disc.note || '')}</div>
    </section>`;
  } else if (nv) {
    const years = (nv.namu_years || []).map((y) => `<span class="ok-year"><b>${y.year}</b> ${won(y.realized_net_won)}</span>`).join('');
    warnHTML = `
    <section class="ok-note">
      <div class="ok-title">✅ 나무증권 실측 교차검증 — ${esc(nv.name)} (정상 일치)</div>
      <div class="ok-body">${esc(nv.summary)}</div>
      <div class="cmp-box ok-cmp">
        <div class="cmp-line"><span>도미노 표시 실현</span><b>${won(nv.domino_realized_won)}</b></div>
        <div class="cmp-line"><span>나무증권 실측 세후 (${esc(nv.namu_period || '')})</span><b>${won(nv.namu_net_won)}</b></div>
        <div class="cmp-line"><span>제비용</span><b>${won(nv.namu_fee_won || 0)}</b></div>
        <div class="cmp-line"><span>확인분과의 차이</span><b>${won(nv.gap_won)}</b></div>
      </div>
      ${years ? `<div class="ok-years">${years}</div>` : ''}
      <div class="basis-note">${esc(nv.note || '')}</div>
    </section>`;
  }

  return `
  <div class="tab-head"><h2>종목별 타임라인</h2><p>매수·매도·배당·대체 내역과 가격대별 매수 집중도</p></div>

  <section class="card">
    <div class="section-head"><div class="card-title">종목 선택</div><span class="badge">${stocks.length}종목</span></div>
    <select id="tlSelect" class="select" aria-label="종목 선택">${opts}</select>
    <div class="stock-head">
      <div>
        <div class="stock-name">${esc(s.name)}${s.has_discrepancy ? '<span class="warn-badge">⚠️ 괴리</span>' : ''}${s.namu_status === 'match' ? '<span class="ok-badge">✅ 나무증권 실측 확인</span>' : ''}</div>
        <div class="stock-code">${esc(s.code)} · ${assetTag(s.market)} · ${esc(s.first_trade_date || '')} ~ ${esc(s.last_trade_date || '')}</div>
      </div>
    </div>
    <div class="tiles">
      <div class="tile"><div class="tl">보유 수량</div><div class="tv">${fmtShares(s.shares_held)}주</div><div class="ts">평단 ${won(s.avg_price_won)}</div></div>
      <div class="tile"><div class="tl">현재가</div><div class="tv">${won(s.current_price_won)}</div><div class="ts">평가 ${kor(s.valuation_won)}원</div></div>
      <div class="tile"><div class="tl">평가손익</div><div class="tv ${cls(s.unrealized_pnl_won)}">${kor(s.unrealized_pnl_won, { sign: true })}</div><div class="ts">${pctS(s.unrealized_pct, 2)}</div></div>
      <div class="tile"><div class="tl">도미노 실현</div><div class="tv ${cls(s.realized_pnl_won)}">${kor(s.realized_pnl_won, { sign: true })}</div><div class="ts">${s.has_discrepancy ? '나무 실측 ' + kor(s.namu_net_won, { sign: true }) + '원' : s.namu_status === 'match' ? '나무 실측 일치' : '거래 ' + s.trade_count + '건'}</div></div>
      <div class="tile"><div class="tl">배당 세후</div><div class="tv green">${kor(s.dividend_net_won)}원</div><div class="ts">${s.dividend_entries}건</div></div>
      <div class="tile"><div class="tl">원금</div><div class="tv">${kor(s.principal_won)}원</div><div class="ts">거래 ${s.trade_count}건</div></div>
    </div>
  </section>

  ${warnHTML}

  <section class="card">
    <div class="section-head"><div class="card-title">가격대별 매수 집중도</div><span class="badge">매수 ${buys}건</span></div>
    ${bandRows || '<div class="empty">매수 내역이 없어요</div>'}
    <div class="card-sub">막대는 가격대별 매수 금액. 진한 빨강이 가장 비싸게 산 구간이에요.</div>
  </section>

  <section class="card">
    <div class="section-head"><div class="card-title">전체 타임라인</div><span class="badge">${ev.length}건 · 최신순</span></div>
    <div class="legend" style="margin-bottom:4px"><span><span class="chip chip-buy">매수</span></span><span><span class="chip chip-sell">매도</span></span><span><span class="chip chip-div">배당</span></span><span><span class="chip chip-tr">대체</span></span></div>
    <div class="tl-wrap">${shown.map(tlRow).join('') || '<div class="empty">내역이 없어요</div>'}</div>
    ${ev.length > state.timelineLimit ? `<button type="button" class="btn btn-soft btn-block more-btn" id="tlMore">더 보기 (${ev.length - state.timelineLimit}건 남음)</button>` : ''}
    <div class="card-note">도미노 표시 거래일은 결제일(나무 체결일 +2영업일) 기준. 대체입출고는 계좌 간 이체·액면분할 등 실제 매매가 아닌 변동이에요.</div>
  </section>`;
}

function attachTab3() {
  const sel = $('#tlSelect');
  if (sel) sel.onchange = () => { state.timelineCode = sel.value; state.timelineLimit = 40; renderMain(); };
  const more = $('#tlMore');
  if (more) more.onclick = () => { state.timelineLimit += 60; renderMain(); };
}

/* ================= 탭 4: 미래 시뮬레이터 ================= */
function tab4HTML() {
  const stocks = data.stocks;
  if (!stocks.some((s) => s.code === state.simCode)) state.simCode = stocks[0].code;
  const s = stocks.find((x) => x.code === state.simCode);
  const maxMan = Math.max(1000, Math.ceil(((s.principal_won / 1e4) * 0.5) / 100) * 100);
  if (state.simAddMan > maxMan) state.simAddMan = maxMan;
  if (state.simAddMan < 0) state.simAddMan = 0;
  if (state.simTarget == null) state.simTarget = Math.max(1, Math.round(s.current_price_won * 1.2));
  const step = maxMan >= 5000 ? 100 : 10;

  const opts = stocks.map((x) => `<option value="${esc(x.code)}" ${x.code === s.code ? 'selected' : ''}>${esc(x.name)} · ${assetTag(x.market)}</option>`).join('');

  const r3 = data.dividends.recent3;
  const dvYears = data.dividends.by_year.filter((y) => r3.years.includes(y.year));
  const maxDv = Math.max(...dvYears.map((y) => y.net_won), 1);
  const dvBars = dvYears.map((y) => `
    <div class="dv-bar">
      <div class="yl">${y.year}년</div>
      <div class="yv green">${kor(y.net_won)}원</div>
      <div class="track"><div class="fill" style="width:${Math.max(4, (y.net_won / maxDv) * 100).toFixed(1)}%"></div></div>
    </div>`).join('');

  return `
  <div class="tab-head"><h2>미래 시뮬레이터</h2><p>추가 매수·목표가·배당 현금흐름을 미리 계산해 보세요</p></div>

  <section class="card">
    <div class="section-head"><div class="card-title">추가 매수 시뮬레이터</div><span class="badge">평단·본전 실시간</span></div>
    <select id="simSelect" class="select" aria-label="시뮬레이션 종목 선택">${opts}</select>
    <div class="tiles two" style="margin-top:12px">
      <div class="tile"><div class="tl">보유 · 평단</div><div class="tv sm">${fmtShares(s.shares_held)}주 · ${won(s.avg_price_won)}</div></div>
      <div class="tile"><div class="tl">현재가 · 평가손익</div><div class="tv sm ${cls(s.unrealized_pnl_won)}">${won(s.current_price_won)} · ${kor(s.unrealized_pnl_won, { sign: true })}</div></div>
    </div>
    <div class="slider-head"><span class="slider-label">추가 매수 금액</span><span class="slider-val" id="simAddLabel">0원</span></div>
    <input type="range" id="simSlider" min="0" max="${maxMan}" step="${step}" value="${state.simAddMan}" aria-label="추가 매수 금액 슬라이더">
    <div class="range-scale"><span>0원</span><span>${kor(maxMan * 1e4)}원</span></div>
    <div class="sim-result" id="simResult"></div>
    <div class="card-note">새 평단 = (기존 원금 + 추가 매수금) ÷ (기존 주수 + 추가 주수). 현재가로 추가 매수한다고 가정해요.</div>
  </section>

  <section class="card">
    <div class="section-head"><div class="card-title">목표가 &amp; 계좌 회복 계산기</div><span class="badge">${esc(s.name)}</span></div>
    <div class="field">
      <input type="number" id="simTarget" inputmode="numeric" min="0" step="1" value="${Math.round(state.simTarget)}" aria-label="목표 주가">
      <span class="unit">원</span>
    </div>
    <div class="presets" id="targetPresets">
      <button type="button" class="preset" data-pct="0">현재가</button>
      <button type="button" class="preset" data-pct="10">+10%</button>
      <button type="button" class="preset" data-pct="25">+25%</button>
      <button type="button" class="preset" data-pct="50">+50%</button>
      <button type="button" class="preset" data-pct="100">+100%</button>
    </div>
    <div class="sim-result" id="targetResult"></div>
    <div class="card-note">계좌 전체 평가금액 = 다른 종목 평가금액(그대로) + 이 종목 목표가 평가금액. 실현손익·배당은 제외한 평가 기준이에요.</div>
  </section>

  <section class="card">
    <div class="section-head"><div class="card-title">배당 현금흐름 전망</div><span class="badge">세후 실수령</span></div>
    <div class="dv-bars">${dvBars}</div>
    <div class="tiles">
      <div class="tile"><div class="tl">최근 3년 세후 배당</div><div class="tv green">${kor(r3.net_won)}원</div><div class="ts">${r3.years.join('·')}</div></div>
      <div class="tile"><div class="tl">월평균 환산</div><div class="tv">${kor(r3.monthly_avg_won)}원</div><div class="ts">3년 합 ÷ 36개월</div></div>
      <div class="tile"><div class="tl">2026년 월평균</div><div class="tv">${kor(r3.y2026_monthly_won)}원</div><div class="ts">연 ${kor(r3.y2026_net_won)}원 ÷ 12</div></div>
    </div>
    <div class="card-sub">2024년 ${kor((data.dividends.by_year.find((y) => y.year === 2024) || { net_won: 0 }).net_won)}원 → 2025년 ${kor((data.dividends.by_year.find((y) => y.year === 2025) || { net_won: 0 }).net_won)}원 → 2026년 ${kor(r3.y2026_net_won)}원. 2026년은 12월 2일 입금분까지 반영했어요.</div>
  </section>`;
}

function updateSimResults() {
  const box = $('#simResult');
  if (!box) return;
  const s = data.stocks.find((x) => x.code === state.simCode);
  if (!s) return;
  const price = s.current_price_won;
  const addWon = state.simAddMan * 1e4;
  const addShares = price > 0 ? addWon / price : 0;
  const newShares = s.shares_held + addShares;
  const newPrincipal = s.principal_won + addWon;
  const newAvg = newShares > 0 ? newPrincipal / newShares : 0;
  const curRise = price > 0 ? (s.avg_price_won / price - 1) * 100 : 0;
  const newRise = price > 0 ? (newAvg / price - 1) * 100 : 0;
  const delta = newRise - curRise;
  const newPnl = newShares * price - newPrincipal;

  const label = $('#simAddLabel');
  if (label) label.textContent = addWon > 0 ? kor(addWon) + '원' : '0원';

  box.innerHTML = `
    <div class="tile full">
      <div class="tl">본전 도달 필요 상승률</div>
      <div class="tv">${curRise.toFixed(1)}% → ${newRise.toFixed(1)}%</div>
      <div class="delta ${delta < 0 ? 'good' : delta > 0 ? 'bad' : ''}">${delta === 0 ? '변화 없음' : (delta > 0 ? '+' : '−') + Math.abs(delta).toFixed(1) + '%p ' + (delta < 0 ? '낮아져요' : '높아져요')}</div>
    </div>
    <div class="tile"><div class="tl">새 평단가</div><div class="tv">${won(newAvg)}</div><div class="delta">지금 ${won(s.avg_price_won)}</div></div>
    <div class="tile"><div class="tl">새 보유 수량</div><div class="tv">${fmtShares(newShares)}주</div><div class="delta">+${fmtShares(addShares)}주 추가</div></div>
    <div class="tile"><div class="tl">추가 매수 금액</div><div class="tv">${kor(addWon)}원</div><div class="delta">현재가 ${won(price)} 기준</div></div>
    <div class="tile"><div class="tl">새 평가손익 (현재가)</div><div class="tv ${cls(newPnl)}">${kor(newPnl, { sign: true })}원</div><div class="delta">평가금액 ${kor(newShares * price)}원</div></div>`;
}

function updateTargetResults() {
  const box = $('#targetResult');
  if (!box) return;
  const s = data.stocks.find((x) => x.code === state.simCode);
  if (!s) return;
  const pf = data.portfolio.implied;
  const t = Number(state.simTarget) || 0;
  const val = t * s.shares_held;
  const pnl = val - s.principal_won;
  const ret = s.principal_won > 0 ? (pnl / s.principal_won) * 100 : 0;
  const acctVal = pf.valuation_won - s.valuation_won + val;
  const acctPnl = acctVal - pf.principal_won;
  const acctPct = pf.principal_won > 0 ? (acctVal / pf.principal_won) * 100 : 0;
  const remain = acctVal > 0 ? (pf.principal_won / acctVal - 1) * 100 : 0;
  const weightNow = pf.valuation_won > 0 ? (s.valuation_won / pf.valuation_won) * 100 : 0;
  const weightAfter = acctVal > 0 ? (val / acctVal) * 100 : 0;

  box.innerHTML = `
    <div class="tile"><div class="tl">목표가 평가금액</div><div class="tv">${kor(val)}원</div><div class="delta">목표가 ${won(t)} × ${fmtShares(s.shares_held)}주</div></div>
    <div class="tile"><div class="tl">예상 평가손익</div><div class="tv ${cls(pnl)}">${kor(pnl, { sign: true })}원</div><div class="delta">${pctS(ret, 1)}</div></div>
    <div class="tile full">
      <div class="tl">계좌 전체 평가손익</div>
      <div class="tv ${cls(acctPnl)}">${kor(acctPnl, { sign: true })}원</div>
      <div class="delta">평가금액 ${kor(acctVal)}원 · 원금의 ${acctPct.toFixed(1)}%</div>
    </div>
    <div class="tile"><div class="tl">원금 회복까지</div><div class="tv">${remain > 0 ? '+' + remain.toFixed(1) + '%' : remain.toFixed(1) + '%'}</div><div class="delta">${remain > 0 ? '계좌 평가금액이 더 올라야 원금' : '이미 원금 이상'}</div></div>
    <div class="tile"><div class="tl">계좌 내 비중</div><div class="tv">${weightNow.toFixed(1)}% → ${weightAfter.toFixed(1)}%</div><div class="delta">목표가 도달 시</div></div>`;
}

function attachTab4() {
  const sel = $('#simSelect');
  if (sel) sel.onchange = () => { state.simCode = sel.value; state.simAddMan = 0; state.simTarget = null; renderMain(); };
  const slider = $('#simSlider');
  if (slider) slider.oninput = () => { state.simAddMan = Number(slider.value) || 0; updateSimResults(); };
  const target = $('#simTarget');
  if (target) target.oninput = () => { const v = Number(target.value); state.simTarget = isFinite(v) && v > 0 ? v : 0; updateTargetResults(); };
  const s = data.stocks.find((x) => x.code === state.simCode);
  $$('#targetPresets .preset').forEach((b) => {
    const p = Number(b.dataset.pct) || 0;
    if (s && Math.abs((state.simTarget || 0) - Math.round(s.current_price_won * (1 + p / 100))) < 1) b.classList.add('on');
    b.onclick = () => {
      if (!s) return;
      state.simTarget = Math.max(1, Math.round(s.current_price_won * (1 + p / 100)));
      if (target) target.value = state.simTarget;
      $$('#targetPresets .preset').forEach((x) => x.classList.toggle('on', x === b));
      updateTargetResults();
    };
  });
  updateSimResults();
  updateTargetResults();
}

/* ---------------- 데이터 불러오기 / 내보내기 / 초기화 ---------------- */
function resetDerivedState() {
  state.timelineCode = data.stocks[0] ? data.stocks[0].code : null;
  state.simCode = data.stocks[0] ? data.stocks[0].code : null;
  state.realizedLimit = 30;
  state.realizedQuery = '';
  state.realizedMode = 'top';
  state.timelineLimit = 40;
  state.simAddMan = 0;
  state.simTarget = null;
  state.scoreMode = 'app';
}

function loadStored() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isValidBundle(parsed)) { data = parsed; return true; }
    }
  } catch (e) { /* 저장소를 못 읽으면 데모로 동작 */ }
  data = DEMO;
  return false;
}

async function handleFile(file) {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!isValidBundle(parsed)) { toast('invest-mirror 데이터 파일(.json)이 아니에요'); return; }
    data = parsed;
    let saved = true;
    try { localStorage.setItem(LS_KEY, JSON.stringify(parsed)); } catch (e) { saved = false; }
    resetDerivedState();
    closeSheet();
    renderHeader();
    renderMain();
    window.scrollTo(0, 0);
    toast(saved ? '내 데이터를 불러왔어요 (이 기기에만 저장)' : '불러왔어요 (저장 공간 부족으로 이번 세션에만 유지)');
  } catch (e) {
    toast('파일을 읽지 못했어요. JSON 형식을 확인해 주세요');
  }
}

function exportData() {
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'invest_mirror_data.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  toast('현재 데이터를 .json 파일로 내보냈어요');
}

function resetData() {
  const ok = window.confirm('이 기기에 저장된 내 데이터를 지우고 익명 데모로 돌아갈까요? (원본 .json 파일은 그대로 남아 있어요)');
  if (!ok) return;
  try { localStorage.removeItem(LS_KEY); } catch (e) { /* noop */ }
  data = DEMO;
  resetDerivedState();
  closeSheet();
  renderHeader();
  renderMain();
  toast('익명 데모 데이터로 돌아왔어요');
}

function openSheet() {
  const isDemo = data === DEMO;
  $('#sheetBody').innerHTML = `
    <h2>데이터 관리</h2>
    <p class="card-sub">내 데이터는 서버로 전송되지 않고 <b>이 기기의 localStorage</b>에만 저장돼요.</p>
    <button class="sheet-btn primary" id="sheetLoad" type="button">📂 내 데이터 불러오기 (.json)</button>
    <button class="sheet-btn ghost" id="sheetExport" type="button">현재 데이터 내보내기 (.json)</button>
    <button class="sheet-btn danger" id="sheetReset" type="button">익명 데모로 초기화</button>
    <div class="sheet-info">현재 데이터: ${isDemo ? '익명 데모(샘플)' : '내 데이터 · 기준일 ' + esc(data.meta.basis_date || '-')}<br>
    종목 ${data.stocks.length}개 · 실현수익 ${data.realized_by_stock.length}종목 · 거래 ${data.stocks.reduce((a, s) => a + (s.trade_count || 0), 0).toLocaleString()}건 · 배당 ${data.dividends.entries}건<br>
    invest-mirror 데이터 번들(.json)만 불러올 수 있어요.</div>
    <button class="sheet-btn ghost" id="sheetClose" type="button">닫기</button>`;
  $('#sheetWrap').classList.remove('hidden');
  $('#sheetLoad').onclick = () => { $('#fileInput').click(); };
  $('#sheetExport').onclick = exportData;
  $('#sheetReset').onclick = resetData;
  $('#sheetClose').onclick = closeSheet;
}
function closeSheet() { $('#sheetWrap').classList.add('hidden'); }

/* ---------------- 부트 ---------------- */
function boot() {
  loadStored();
  resetDerivedState();

  $('#tabbar').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (btn) switchTab(Number(btn.dataset.tab));
  });
  $('#btnSettings').addEventListener('click', openSheet);
  $('#bannerLoad').addEventListener('click', () => $('#fileInput').click());
  $('#sheetWrap').addEventListener('click', (e) => { if (e.target === $('#sheetWrap')) closeSheet(); });
  $('#fileInput').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) handleFile(f);
    e.target.value = '';
  });

  renderHeader();
  renderTabbar();
  renderMain();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => { /* 오프라인 캐시는 있으면 좋은 기능 */ });
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
