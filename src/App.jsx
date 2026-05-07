import { useMemo, useState } from 'react';

const COLUMNS = [
  'amz_orderid','amazonorderid','replacement_order_id','orderdate','orderstatus','marketplaceid','paymentmethoddetails','ordercurrency','shipping_city','shipping_state','shipping_country_code','shipping_postal_code','sales_channel','orderitemid','asin','seller_sku','title','quantity_ordered','quantity_shipped','currency','is_gift','is_transparency','item_price','promotion_discount','shipping_price_estimated','shipping_price_actual','shipping_discount_estimated','shipping_discount_actual','giftwrap_price_estimated','giftwrap_price_actual','commission_estimated','commission_actual','fba_fee_estimated','fba_fee_actual','cost_of_goods_sold','profit_estimated','profit_actual','finance_vs_estimated_diff','is_buyer_requested_cancel','buyer_cancel_reason','record_createdon','record_updatedon','fulfillmentchannel','orderdate_in_pt','isbusinessorder'
];

const DATA = [
  {
    amz_orderid: 1001, amazonorderid: 'AMZ-111', replacement_order_id: '', orderdate: '2026-05-01T10:30:00Z', orderstatus: 'Shipped', marketplaceid: 'ATVPDKIKX0DER', paymentmethoddetails: 'Card', ordercurrency: 'USD', shipping_city: 'Seattle', shipping_state: 'WA', shipping_country_code: 'US', shipping_postal_code: '98101', sales_channel: 'Amazon.com', orderitemid: 5001, asin: 'B000111', seller_sku: 'SKU-1', title: 'Sample Product 1', quantity_ordered: 1, quantity_shipped: 1, currency: 'USD', is_gift: false, is_transparency: false, item_price: 29.99, promotion_discount: 0, shipping_price_estimated: 4.99, shipping_price_actual: 4.99, shipping_discount_estimated: 0, shipping_discount_actual: 0, giftwrap_price_estimated: 0, giftwrap_price_actual: 0, commission_estimated: 3.25, commission_actual: 3.2, fba_fee_estimated: 5.1, fba_fee_actual: 5.25, cost_of_goods_sold: 12.5, profit_estimated: 9.14, profit_actual: 9.05, finance_vs_estimated_diff: -0.09, is_buyer_requested_cancel: false, buyer_cancel_reason: '', record_createdon: '2026-05-01T10:35:00Z', record_updatedon: '2026-05-01T11:00:00Z', fulfillmentchannel: 'AFN', orderdate_in_pt: '2026-05-01T03:30:00Z', isbusinessorder: false,
  },
  {
    amz_orderid: 1002, amazonorderid: 'AMZ-222', replacement_order_id: 'AMZ-201', orderdate: '2026-05-03T16:00:00Z', orderstatus: 'Pending', marketplaceid: 'A1PA6795UKMFR9', paymentmethoddetails: 'Card', ordercurrency: 'USD', shipping_city: 'Austin', shipping_state: 'TX', shipping_country_code: 'US', shipping_postal_code: '73301', sales_channel: 'Amazon.com', orderitemid: 5002, asin: 'B000222', seller_sku: 'SKU-2', title: 'Sample Product 2', quantity_ordered: 2, quantity_shipped: 0, currency: 'USD', is_gift: true, is_transparency: false, item_price: 59.99, promotion_discount: 4, shipping_price_estimated: 0, shipping_price_actual: 0, shipping_discount_estimated: 0, shipping_discount_actual: 0, giftwrap_price_estimated: 2, giftwrap_price_actual: 0, commission_estimated: 6.5, commission_actual: 0, fba_fee_estimated: 10.2, fba_fee_actual: 0, cost_of_goods_sold: 25, profit_estimated: 14.29, profit_actual: 0, finance_vs_estimated_diff: -14.29, is_buyer_requested_cancel: false, buyer_cancel_reason: '', record_createdon: '2026-05-03T16:01:00Z', record_updatedon: '2026-05-03T16:01:00Z', fulfillmentchannel: 'MFN', orderdate_in_pt: '2026-05-03T09:00:00Z', isbusinessorder: true,
  },
  {
    amz_orderid: 1003, amazonorderid: 'AMZ-333', replacement_order_id: '', orderdate: '2026-05-05T08:10:00Z', orderstatus: 'Canceled', marketplaceid: 'ATVPDKIKX0DER', paymentmethoddetails: 'Card', ordercurrency: 'USD', shipping_city: 'Denver', shipping_state: 'CO', shipping_country_code: 'US', shipping_postal_code: '80201', sales_channel: 'Amazon.com', orderitemid: 5003, asin: 'B000333', seller_sku: 'SKU-3', title: 'Sample Product 3', quantity_ordered: 1, quantity_shipped: 0, currency: 'USD', is_gift: false, is_transparency: true, item_price: 14.99, promotion_discount: 0, shipping_price_estimated: 3.99, shipping_price_actual: 0, shipping_discount_estimated: 0, shipping_discount_actual: 0, giftwrap_price_estimated: 0, giftwrap_price_actual: 0, commission_estimated: 2.2, commission_actual: 0, fba_fee_estimated: 3.6, fba_fee_actual: 0, cost_of_goods_sold: 8, profit_estimated: 1.19, profit_actual: 0, finance_vs_estimated_diff: -1.19, is_buyer_requested_cancel: true, buyer_cancel_reason: 'Found lower price', record_createdon: '2026-05-05T08:15:00Z', record_updatedon: '2026-05-05T08:20:00Z', fulfillmentchannel: 'AFN', orderdate_in_pt: '2026-05-05T01:10:00Z', isbusinessorder: true,
  }
];

export default function App() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [businessOrder, setBusinessOrder] = useState('all');

  const productOptions = useMemo(() => [...new Set(DATA.map((row) => row.asin))], []);

  const filteredRows = useMemo(() => DATA.filter((row) => {
    const dateOnly = row.orderdate.slice(0, 10);
    const inStart = !startDate || dateOnly >= startDate;
    const inEnd = !endDate || dateOnly <= endDate;
    const inProduct = selectedProducts.length === 0 || selectedProducts.includes(row.asin);
    const inBusiness = businessOrder === 'all' || (businessOrder === 'yes' ? row.isbusinessorder : !row.isbusinessorder);
    return inStart && inEnd && inProduct && inBusiness;
  }), [startDate, endDate, selectedProducts, businessOrder]);

  const handleMultiSelect = (event) => {
    const values = Array.from(event.target.selectedOptions, (opt) => opt.value);
    setSelectedProducts(values);
  };

  return (
    <div className="page">
      <h1>Amazon Breakeven Listing</h1>
      <div className="filters">
        <label>Start Date <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} /></label>
        <label>End Date <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} /></label>
        <label>Products (ASIN - multiple)
          <select multiple value={selectedProducts} onChange={handleMultiSelect}>
            {productOptions.map((asin) => <option key={asin} value={asin}>{asin}</option>)}
          </select>
        </label>
        <fieldset>
          <legend>Business Order</legend>
          <label><input type="radio" name="business" value="all" checked={businessOrder === 'all'} onChange={(e) => setBusinessOrder(e.target.value)} />All</label>
          <label><input type="radio" name="business" value="yes" checked={businessOrder === 'yes'} onChange={(e) => setBusinessOrder(e.target.value)} />Business Only</label>
          <label><input type="radio" name="business" value="no" checked={businessOrder === 'no'} onChange={(e) => setBusinessOrder(e.target.value)} />Non-Business Only</label>
        </fieldset>
      </div>

      <div className="table-wrap">
        <table>
          <thead><tr>{COLUMNS.map((col) => <th key={col}>{col}</th>)}</tr></thead>
          <tbody>
            {filteredRows.map((row) => (
              <tr key={`${row.amazonorderid}-${row.orderitemid}`}>
                {COLUMNS.map((col) => <td key={col}>{String(row[col] ?? '')}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
