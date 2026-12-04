# Automation review and corrections

- Corrected the bill payment method from unsupported bank to the observed native bank_transfer value. The original 422 was validation of an automation payload, not an application defect; the complete E1 rerun passed.

- Corrected POS VAT setup to the actual taxRegistered/taxPercentage/pricesIncludeTax fields and added fresh precondition assertions. The original cart total 90 followed an unregistered-company fixture; it is not a tax-engine defect.

- Corrected the quantity selector to the line Quantity wrapper. The initial generic first spinbutton selected the disabled FX rate; no source invoice was saved on that failed attempt. The complete E4 rerun passed.

- Moved shared catalogue cleanup out of the transfer/processing case finally blocks into durable campaign teardown. The first transfer and processing cases completed business assertions but timed out during shared archival. Both complete reruns and the final campaign recovery passed.

- The first E6 reached correct receiving, lot allocation and approved disposal, but its final lookup assumed a depleted lot remains in the default positive-balance catalogue. Corrected that assumption: reconcile initial 2 minus approved disposal 2, untouched fresh quantity/physical stock 2, and refusal of another unit from the exhausted lot. The whole E6 rerun passed.

- The corrected POS sale, stock, X/Z amounts and close reconciled at 153.50, but the script requested the X PDF after closure and the server correctly rejected that order with 422. Moved X PDF capture before closing and Z PDF capture after closing; the full POS rerun and final recovery passed.

- Live requests run serially under the shared lock with no automatic mutation retries. Every owned record is journaled before dependent checks, and interrupted work is recovered before another campaign selection. Raw failed attempts remain historical evidence; only the reviewed latest case result counts.
