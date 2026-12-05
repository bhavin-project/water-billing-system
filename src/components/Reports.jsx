// import React, { useState, useEffect, useRef } from 'react';
// import { getQuarters, getBlocks, getQuarterReport, getBillsByUnit, getPaymentsByUnit, getUnits } from '../api/api';
// import { toast } from 'react-toastify';
// import { formatCurrency, getStatusBadge, formatDate } from '../utils/helpers';
// import { useReactToPrint } from 'react-to-print';

// const Reports = () => {
//   const [quarters, setQuarters] = useState([]);
//   const [units, setUnits] = useState([]);
//   const [selectedQuarter, setSelectedQuarter] = useState('');
//   const [selectedUnit, setSelectedUnit] = useState('');
//   const [reportType, setReportType] = useState('quarter');
//   const [report, setReport] = useState(null);
//   const [unitBills, setUnitBills] = useState([]);
//   const [unitPayments, setUnitPayments] = useState([]);
//   const printRef = useRef();

//   useEffect(() => {
//     Promise.all([getQuarters(), getUnits()]).then(([qRes, uRes]) => {
//       setQuarters(qRes.data);
//       setUnits(uRes.data);
//     });
//   }, []);

//   const loadQuarterReport = async (quarterId) => {
//     setSelectedQuarter(quarterId);
//     if (!quarterId) return;
//     try {
//       const res = await getQuarterReport(quarterId);
//       setReport(res.data);
//     } catch (err) {
//       toast.error('Failed to load report');
//     }
//   };

//   const loadUnitHistory = async (unitId) => {
//     setSelectedUnit(unitId);
//     if (!unitId) return;
//     try {
//       const [billsRes, paymentsRes] = await Promise.all([
//         getBillsByUnit(unitId),
//         getPaymentsByUnit(unitId)
//       ]);
//       setUnitBills(billsRes.data);
//       setUnitPayments(paymentsRes.data);
//     } catch (err) {
//       toast.error('Failed to load unit history');
//     }
//   };

//   const handlePrint = useReactToPrint({
//     content: () => printRef.current,
//   });

//   return (
//     <div>
//       <h2 className="mb-4"><i className="bi bi-bar-chart me-2"></i>Reports</h2>

//       <div className="row mb-4">
//         <div className="col-md-3">
//           <label className="form-label">Report Type</label>
//           <select className="form-select" value={reportType}
//                   onChange={e => { setReportType(e.target.value); setReport(null); setUnitBills([]); }}>
//             <option value="quarter">Quarter-wise Report</option>
//             <option value="unit">Unit History</option>
//           </select>
//         </div>

//         {reportType === 'quarter' && (
//           <div className="col-md-3">
//             <label className="form-label">Quarter</label>
//             <select className="form-select" value={selectedQuarter}
//                     onChange={e => loadQuarterReport(e.target.value)}>
//               <option value="">Select Quarter</option>
//               {quarters.map(q => (
//                 <option key={q.id} value={q.id}>{q.label}</option>
//               ))}
//             </select>
//           </div>
//         )}

//         {reportType === 'unit' && (
//           <div className="col-md-3">
//             <label className="form-label">Unit</label>
//             <select className="form-select" value={selectedUnit}
//                     onChange={e => loadUnitHistory(e.target.value)}>
//               <option value="">Select Unit</option>
//               {units.map(u => (
//                 <option key={u.id} value={u.id}>{u.unitNumber} - {u.ownerName}</option>
//               ))}
//             </select>
//           </div>
//         )}

//         <div className="col-md-2 d-flex align-items-end">
//           <button className="btn btn-outline-primary" onClick={handlePrint}>
//             <i className="bi bi-printer me-1"></i> Print
//           </button>
//         </div>
//       </div>

//       <div ref={printRef}>
//         {/* Quarter Report */}
//         {reportType === 'quarter' && report && (
//           <div>
//             <div className="card mb-3">
//               <div className="card-header bg-primary text-white">
//                 <h5 className="mb-0">Quarter Report: {report.quarterLabel}</h5>
//               </div>
//               <div className="card-body">
//                 <div className="row text-center">
//                   <div className="col-md-2">
//                     <h6 className="text-muted">Total Units</h6>
//                     <h4>{report.totalUnits}</h4>
//                   </div>
//                   <div className="col-md-2">
//                     <h6 className="text-muted">Bills Generated</h6>
//                     <h4>{report.billsGenerated}</h4>
//                   </div>
//                   <div className="col-md-2">
//                     <h6 className="text-muted">Paid</h6>
//                     <h4 className="text-success">{report.paidCount}</h4>
//                   </div>
//                   <div className="col-md-2">
//                     <h6 className="text-muted">Partially Paid</h6>
//                     <h4 className="text-warning">{report.partiallyPaidCount}</h4>
//                   </div>
//                   <div className="col-md-2">
//                     <h6 className="text-muted">Unpaid</h6>
//                     <h4 className="text-danger">{report.unpaidCount}</h4>
//                   </div>
//                 </div>
//                 <hr />
//                 <div className="row text-center">
//                   <div className="col-md-4">
//                     <h6 className="text-muted">Total Billed</h6>
//                     <h4>{formatCurrency(report.totalBilled)}</h4>
//                   </div>
//                   <div className="col-md-4">
//                     <h6 className="text-muted">Collected</h6>
//                     <h4 className="text-success">{formatCurrency(report.totalCollected)}</h4>
//                   </div>
//                   <div className="col-md-4">
//                     <h6 className="text-muted">Outstanding</h6>
//                     <h4 className="text-danger">{formatCurrency(report.totalOutstanding)}</h4>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="table-responsive">
//               <table className="table table-striped table-bordered table-sm">
//                 <thead className="table-dark">
//                   <tr>
//                     <th>#</th>
//                     <th>Unit</th>
//                     <th>Block</th>
//                     <th>Owner</th>
//                     <th>Units Used</th>
//                     <th>Bill Amount</th>
//                     <th>Prev Balance</th>
//                     <th>Net Amount</th>
//                     <th>Paid</th>
//                     <th>Balance</th>
//                     <th>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {report.bills.map((bill, idx) => (
//                     <tr key={bill.id}>
//                       <td>{idx + 1}</td>
//                       <td><strong>{bill.unitNumber}</strong></td>
//                       <td>{bill.blockName}</td>
//                       <td>{bill.ownerName}</td>
//                       <td>{bill.unitsConsumed}</td>
//                       <td>{formatCurrency(bill.totalAmount)}</td>
//                       <td>{formatCurrency(bill.previousBalance)}</td>
//                       <td><strong>{formatCurrency(bill.netAmount)}</strong></td>
//                       <td className="text-success">{formatCurrency(bill.amountPaid)}</td>
//                       <td className={parseFloat(bill.balanceAmount) > 0 ? 'text-danger fw-bold' : ''}>
//                         {formatCurrency(bill.balanceAmount)}
//                       </td>
//                       <td><span className={`badge ${getStatusBadge(bill.status)}`}>{bill.status}</span></td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {/* Unit History */}
//         {reportType === 'unit' && unitBills.length > 0 && (
//           <div>
//             <h5>Bill History</h5>
//             <div className="table-responsive mb-4">
//               <table className="table table-striped table-bordered">
//                 <thead className="table-dark">
//                   <tr>
//                     <th>Quarter</th>
//                     <th>Bill No</th>
//                     <th>Units Used</th>
//                     <th>Rate</th>
//                     <th>Amount</th>
//                     <th>Prev Balance</th>
//                     <th>Net Amount</th>
//                     <th>Paid</th>
//                     <th>Balance</th>
//                     <th>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {unitBills.map(bill => (
//                     <tr key={bill.id}>
//                       <td>{bill.quarterLabel}</td>
//                       <td><small>{bill.billNumber}</small></td>
//                       <td>{bill.unitsConsumed}</td>
//                       <td>{formatCurrency(bill.ratePerUnit)}</td>
//                       <td>{formatCurrency(bill.totalAmount)}</td>
//                       <td>{formatCurrency(bill.previousBalance)}</td>
//                       <td><strong>{formatCurrency(bill.netAmount)}</strong></td>
//                       <td className="text-success">{formatCurrency(bill.amountPaid)}</td>
//                       <td className={parseFloat(bill.balanceAmount) > 0 ? 'text-danger' : ''}>
//                         {formatCurrency(bill.balanceAmount)}
//                       </td>
//                       <td><span className={`badge ${getStatusBadge(bill.status)}`}>{bill.status}</span></td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             <h5>Payment History</h5>
//             <div className="table-responsive">
//               <table className="table table-striped table-bordered">
//                 <thead className="table-dark">
//                   <tr>
//                     <th>Receipt No</th>
//                     <th>Quarter</th>
//                     <th>Date</th>
//                     <th>Amount Paid</th>
//                     <th>Mode</th>
//                     <th>Transaction No</th>
//                     <th>Remarks</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {unitPayments.map(p => (
//                     <tr key={p.id}>
//                       <td>{p.receiptNumber}</td>
//                       <td>{p.quarterLabel}</td>
//                       <td>{formatDate(p.paymentDate)}</td>
//                       <td className="text-success fw-bold">{formatCurrency(p.amountPaid)}</td>
//                       <td>{p.paymentMode}</td>
//                       <td>{p.transactionNumber || '-'}</td>
//                       <td>{p.remarks || '-'}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Reports;


import React, { useState, useEffect } from 'react';
import { getQuarters, getBlocks, getQuarterReport, getBillsByUnit, getPaymentsByUnit, getUnits } from '../api/api';
import { toast } from 'react-toastify';
import { formatCurrency, getStatusBadge, formatDate } from '../utils/helpers';


const Reports = () => {
    const [quarters, setQuarters] = useState([]);
    const [units, setUnits] = useState([]);
    const [selectedQuarter, setSelectedQuarter] = useState('');
    const [selectedUnit, setSelectedUnit] = useState('');
    const [reportType, setReportType] = useState('quarter');
    const [report, setReport] = useState(null);
    const [unitBills, setUnitBills] = useState([]);
    const [unitPayments, setUnitPayments] = useState([]);


    useEffect(() => {
        Promise.all([getQuarters(), getUnits()]).then(([qRes, uRes]) => {
            setQuarters(qRes.data);
            setUnits(uRes.data);
        });
    }, []);


    const loadQuarterReport = async (quarterId) => {
        setSelectedQuarter(quarterId);
        if (!quarterId) return;
        try {
            const res = await getQuarterReport(quarterId);
            setReport(res.data);
        } catch (err) {
            toast.error('Failed to load report');
        }
    };


    const loadUnitHistory = async (unitId) => {
        setSelectedUnit(unitId);
        if (!unitId) return;
        try {
            const [billsRes, paymentsRes] = await Promise.all([
                getBillsByUnit(unitId),
                getPaymentsByUnit(unitId)
            ]);
            setUnitBills(billsRes.data);
            setUnitPayments(paymentsRes.data);
        } catch (err) {
            toast.error('Failed to load unit history');
        }
    };


    // ===== PRINT: Quarter Report =====
    const handlePrintQuarter = () => {
        if (!report) return;

        const rows = report.bills.map((bill, idx) => {
            const bal = parseFloat(bill.balanceAmount || 0);
            const balColor = bal > 0 ? 'red' : bal < 0 ? 'green' : '#000';
            let balLabel = '';
            if (bal > 0) balLabel = ' <small style="color:red;">(Due)</small>';
            else if (bal < 0) balLabel = ' <small style="color:green;">(Credit)</small>';
            else balLabel = ' <small style="color:#666;">(Settled)</small>';

            return `
                <tr>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${idx + 1}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px; font-weight:bold;">${bill.unitNumber || ''}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${bill.blockName || ''}</td>
                    <td style="border:1px solid #000; padding:3px 4px; font-size:9px;">${bill.ownerName || '-'}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${bill.unitsConsumed || 0}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px;">${parseFloat(bill.totalAmount || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px;">${parseFloat(bill.previousBalance || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px; font-weight:bold;">${parseFloat(bill.netAmount || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px; color:green;">${parseFloat(bill.amountPaid || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px; color:${balColor}; font-weight:bold;">${bal < 0 ? '(-)' + Math.abs(bal).toFixed(2) : bal.toFixed(2)}${balLabel}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${bill.status || ''}</td>
                </tr>`;
        }).join('');

        const totalBilled = report.bills.reduce((s, b) => s + parseFloat(b.totalAmount || 0), 0);
        const totalPrev = report.bills.reduce((s, b) => s + parseFloat(b.previousBalance || 0), 0);
        const totalNet = report.bills.reduce((s, b) => s + parseFloat(b.netAmount || 0), 0);
        const totalPaid = report.bills.reduce((s, b) => s + parseFloat(b.amountPaid || 0), 0);
        const totalBal = report.bills.reduce((s, b) => s + parseFloat(b.balanceAmount || 0), 0);

        const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Quarter Report - ${report.quarterLabel}</title>
               <style>
    @page { size: A4 portrait; margin: 8mm; }
    body { font-family: Arial, sans-serif; margin: 0; }
    table { page-break-inside: auto; width: 100%; border-collapse: collapse; }
    tr { page-break-inside: avoid; }
    thead { display: table-header-group; }

    /* ===== BLACK & WHITE PRINT ONLY ===== */
    * {
        color: #000 !important;
    }
    small {
        color: #000 !important;
    }
</style>
            </head>
            <body>
                <div style="text-align:center; margin-bottom:8px;">
                    <h3 style="margin:0; font-size:14px;">SILICONE VALLY CO-OP. HOUSING SERVICE SOCIETY LTD.</h3>
                    <p style="margin:2px 0; font-size:11px;">Quarter Report</p>
                    <p style="margin:0; font-size:12px; font-weight:bold;">${report.quarterLabel}</p>
                </div>

                <!-- Summary -->
                <table style="width:100%; border-collapse:collapse; margin-bottom:8px; font-size:9px;">
                    <tr>
                        <td style="border:1px solid #000; padding:4px; text-align:center; background-color:#f8f9fa;">
                            <strong>Total Units:</strong> ${report.totalUnits}
                        </td>
                        <td style="border:1px solid #000; padding:4px; text-align:center; background-color:#f8f9fa;">
                            <strong>Bills Generated:</strong> ${report.billsGenerated}
                        </td>
                        <td style="border:1px solid #000; padding:4px; text-align:center; background-color:#f8f9fa; color:green;">
                            <strong>Paid:</strong> ${report.paidCount}
                        </td>
                        <td style="border:1px solid #000; padding:4px; text-align:center; background-color:#f8f9fa; color:#cc8800;">
                            <strong>Partially Paid:</strong> ${report.partiallyPaidCount}
                        </td>
                        <td style="border:1px solid #000; padding:4px; text-align:center; background-color:#f8f9fa; color:red;">
                            <strong>Unpaid:</strong> ${report.unpaidCount}
                        </td>
                    </tr>
                    <tr>
                        <td colspan="2" style="border:1px solid #000; padding:4px; text-align:center;">
                            <strong>Total Billed:</strong> ₹${parseFloat(report.totalBilled || 0).toFixed(2)}
                        </td>
                        <td colspan="2" style="border:1px solid #000; padding:4px; text-align:center; color:green;">
                            <strong>Collected:</strong> ₹${parseFloat(report.totalCollected || 0).toFixed(2)}
                        </td>
                        <td style="border:1px solid #000; padding:4px; text-align:center; color:red;">
                            <strong>Outstanding:</strong> ₹${parseFloat(report.totalOutstanding || 0).toFixed(2)}
                        </td>
                    </tr>
                </table>

                <!-- Data Table -->
                <table>
                    <thead>
                        <tr style="background-color:#d9d9d9;">
                            <th style="border:1px solid #000; padding:3px 2px; width:4%; font-size:9px;">#</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:8%; font-size:9px;">Unit</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:6%; font-size:9px;">Block</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:15%; font-size:9px;">Owner</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:8%; font-size:9px;">Units Used</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:10%; font-size:9px;">Bill Amount ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:10%; font-size:9px;">Prev Balance ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:10%; font-size:9px;">Net Amount ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:9%; font-size:9px;">Paid ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:12%; font-size:9px;">Balance ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:8%; font-size:9px;">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows}
                        <tr style="background-color:#e2e2e2; font-weight:bold;">
                            <td colspan="5" style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">
                                Total (${report.bills.length} units):
                            </td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalBilled.toFixed(2)}</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalPrev.toFixed(2)}</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalNet.toFixed(2)}</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalPaid.toFixed(2)}</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalBal < 0 ? '(-)' + Math.abs(totalBal).toFixed(2) : totalBal.toFixed(2)}</td>
                            <td style="border:1px solid #000;"></td>
                        </tr>
                    </tbody>
                </table>
            </body>
            </html>`;

        const printWindow = window.open('', '_blank', 'width=1000,height=700');
        printWindow.document.write(html);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => printWindow.print(), 500);
    };


    // ===== PRINT: Unit History =====
    const handlePrintUnit = () => {
        if (unitBills.length === 0 && unitPayments.length === 0) return;

        const selectedUnitObj = units.find(u => u.id.toString() === selectedUnit.toString());
        const unitLabel = selectedUnitObj
            ? `${selectedUnitObj.unitNumber} - ${selectedUnitObj.ownerName}`
            : '';

        const billRows = unitBills.map((bill, idx) => {
            const bal = parseFloat(bill.balanceAmount || 0);
            const balColor = bal > 0 ? 'red' : bal < 0 ? 'green' : '#000';

            return `
                <tr>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${idx + 1}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${bill.quarterLabel || ''}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${bill.billNumber || ''}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${bill.unitsConsumed || 0}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px;">${parseFloat(bill.ratePerUnit || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px;">${parseFloat(bill.totalAmount || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px;">${parseFloat(bill.previousBalance || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px; font-weight:bold;">${parseFloat(bill.netAmount || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px; color:green;">${parseFloat(bill.amountPaid || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px; color:${balColor}; font-weight:bold;">
                        ${bal < 0 ? '(-)' + Math.abs(bal).toFixed(2) : bal.toFixed(2)}
                    </td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${bill.status || ''}</td>
                </tr>`;
        }).join('');

        const paymentRows = unitPayments.map((p, idx) => {
            return `
                <tr>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${idx + 1}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px; font-weight:bold;">${p.receiptNumber || ''}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${p.quarterLabel || ''}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${p.paymentDate || ''}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:right; font-size:9px; color:green; font-weight:bold;">${parseFloat(p.amountPaid || 0).toFixed(2)}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${p.paymentMode || ''}</td>
                    <td style="border:1px solid #000; padding:3px 4px; text-align:center; font-size:9px;">${p.transactionNumber || '-'}</td>
                    <td style="border:1px solid #000; padding:3px 4px; font-size:9px;">${p.remarks || '-'}</td>
                </tr>`;
        }).join('');

        const totalBillAmt = unitBills.reduce((s, b) => s + parseFloat(b.totalAmount || 0), 0);
        const totalBillPrev = unitBills.reduce((s, b) => s + parseFloat(b.previousBalance || 0), 0);
        const totalBillNet = unitBills.reduce((s, b) => s + parseFloat(b.netAmount || 0), 0);
        const totalBillPaid = unitBills.reduce((s, b) => s + parseFloat(b.amountPaid || 0), 0);
        const totalBillBal = unitBills.reduce((s, b) => s + parseFloat(b.balanceAmount || 0), 0);
        const totalPayAmt = unitPayments.reduce((s, p) => s + parseFloat(p.amountPaid || 0), 0);

        const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Unit History - ${unitLabel}</title>
                <style>
    @page { size: A4 portrait; margin: 8mm; }
    body { font-family: Arial, sans-serif; margin: 0; }
    table { page-break-inside: auto; width: 100%; border-collapse: collapse; }
    tr { page-break-inside: avoid; }
    thead { display: table-header-group; }

    /* ===== BLACK & WHITE PRINT ONLY ===== */
    * {
        color: #000 !important;
    }
    small {
        color: #000 !important;
    }
</style>
            </head>
            <body>
                <div style="text-align:center; margin-bottom:8px;">
                    <h3 style="margin:0; font-size:14px;">SILICONE VALLY CO-OP. HOUSING SERVICE SOCIETY LTD.</h3>
                    <p style="margin:2px 0; font-size:11px;">Unit History Report</p>
                    <p style="margin:0; font-size:12px; font-weight:bold;">${unitLabel}</p>
                </div>

                <!-- Bill History -->
                <p style="font-size:11px; font-weight:bold; margin:8px 0 4px 0;">BILL HISTORY</p>
                ${unitBills.length > 0 ? `
                <table>
                    <thead>
                        <tr style="background-color:#d9d9d9;">
                            <th style="border:1px solid #000; padding:3px 2px; width:4%; font-size:9px;">#</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:12%; font-size:9px;">Quarter</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:12%; font-size:9px;">Bill No</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:8%; font-size:9px;">Units Used</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:8%; font-size:9px;">Rate ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:10%; font-size:9px;">Amount ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:10%; font-size:9px;">Prev Balance ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:10%; font-size:9px;">Net Amount ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:9%; font-size:9px;">Paid ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:10%; font-size:9px;">Balance ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:7%; font-size:9px;">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${billRows}
                        <tr style="background-color:#e2e2e2; font-weight:bold;">
                            <td colspan="5" style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">Total:</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalBillAmt.toFixed(2)}</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalBillPrev.toFixed(2)}</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalBillNet.toFixed(2)}</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalBillPaid.toFixed(2)}</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">${totalBillBal < 0 ? '(-)' + Math.abs(totalBillBal).toFixed(2) : totalBillBal.toFixed(2)}</td>
                            <td style="border:1px solid #000;"></td>
                        </tr>
                    </tbody>
                </table>
                ` : '<p style="font-size:10px; color:#666;">No bills found.</p>'}

                <!-- Payment History -->
                <p style="font-size:11px; font-weight:bold; margin:15px 0 4px 0;">PAYMENT HISTORY</p>
                ${unitPayments.length > 0 ? `
                <table>
                    <thead>
                        <tr style="background-color:#d9d9d9;">
                            <th style="border:1px solid #000; padding:3px 2px; width:5%; font-size:9px;">#</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:15%; font-size:9px;">Receipt No</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:12%; font-size:9px;">Quarter</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:12%; font-size:9px;">Date</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:12%; font-size:9px;">Amount ₹</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:10%; font-size:9px;">Mode</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:14%; font-size:9px;">Transaction No</th>
                            <th style="border:1px solid #000; padding:3px 2px; width:20%; font-size:9px;">Remarks</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${paymentRows}
                        <tr style="background-color:#e2e2e2; font-weight:bold;">
                            <td colspan="4" style="border:1px solid #000; padding:3px; text-align:right; font-size:9px;">Total Paid:</td>
                            <td style="border:1px solid #000; padding:3px; text-align:right; font-size:9px; color:green;">${totalPayAmt.toFixed(2)}</td>
                            <td colspan="3" style="border:1px solid #000;"></td>
                        </tr>
                    </tbody>
                </table>
                ` : '<p style="font-size:10px; color:#666;">No payments found.</p>'}
            </body>
            </html>`;

        const printWindow = window.open('', '_blank', 'width=1000,height=700');
        printWindow.document.write(html);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => printWindow.print(), 500);
    };


    // Unified print handler
    const handlePrint = () => {
        if (reportType === 'quarter') {
            handlePrintQuarter();
        } else {
            handlePrintUnit();
        }
    };


    return (
        <div>
            <h2 className="mb-4"><i className="bi bi-bar-chart me-2"></i>Reports</h2>

            <div className="row mb-4">
                <div className="col-md-3">
                    <label className="form-label">Report Type</label>
                    <select className="form-select" value={reportType}
                        onChange={e => { setReportType(e.target.value); setReport(null); setUnitBills([]); setUnitPayments([]); }}>
                        <option value="quarter">Quarter-wise Report</option>
                        <option value="unit">Unit History</option>
                    </select>
                </div>

                {reportType === 'quarter' && (
                    <div className="col-md-3">
                        <label className="form-label">Quarter</label>
                        <select className="form-select" value={selectedQuarter}
                            onChange={e => loadQuarterReport(e.target.value)}>
                            <option value="">Select Quarter</option>
                            {quarters.map(q => (
                                <option key={q.id} value={q.id}>{q.label}</option>
                            ))}
                        </select>
                    </div>
                )}

                {reportType === 'unit' && (
                    <div className="col-md-3">
                        <label className="form-label">Unit</label>
                        <select className="form-select" value={selectedUnit}
                            onChange={e => loadUnitHistory(e.target.value)}>
                            <option value="">Select Unit</option>
                            {units.map(u => (
                                <option key={u.id} value={u.id}>{u.unitNumber} - {u.ownerName}</option>
                            ))}
                        </select>
                    </div>
                )}

                <div className="col-md-2 d-flex align-items-end">
                    <button className="btn btn-outline-primary" onClick={handlePrint}
                        disabled={reportType === 'quarter' ? !report : (unitBills.length === 0 && unitPayments.length === 0)}>
                        <i className="bi bi-printer me-1"></i> Print
                    </button>
                </div>
            </div>

            {/* ===== ON-SCREEN DISPLAY (no print) ===== */}

            {/* Quarter Report */}
            {reportType === 'quarter' && report && (
                <div>
                    <div className="card mb-3">
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">Quarter Report: {report.quarterLabel}</h5>
                        </div>
                        <div className="card-body">
                            <div className="row text-center">
                                <div className="col-md-2">
                                    <h6 className="text-muted">Total Units</h6>
                                    <h4>{report.totalUnits}</h4>
                                </div>
                                <div className="col-md-2">
                                    <h6 className="text-muted">Bills Generated</h6>
                                    <h4>{report.billsGenerated}</h4>
                                </div>
                                <div className="col-md-2">
                                    <h6 className="text-muted">Paid</h6>
                                    <h4 className="text-success">{report.paidCount}</h4>
                                </div>
                                <div className="col-md-2">
                                    <h6 className="text-muted">Partially Paid</h6>
                                    <h4 className="text-warning">{report.partiallyPaidCount}</h4>
                                </div>
                                <div className="col-md-2">
                                    <h6 className="text-muted">Unpaid</h6>
                                    <h4 className="text-danger">{report.unpaidCount}</h4>
                                </div>
                            </div>
                            <hr />
                            <div className="row text-center">
                                <div className="col-md-4">
                                    <h6 className="text-muted">Total Billed</h6>
                                    <h4>{formatCurrency(report.totalBilled)}</h4>
                                </div>
                                <div className="col-md-4">
                                    <h6 className="text-muted">Collected</h6>
                                    <h4 className="text-success">{formatCurrency(report.totalCollected)}</h4>
                                </div>
                                <div className="col-md-4">
                                    <h6 className="text-muted">Outstanding</h6>
                                    <h4 className="text-danger">{formatCurrency(report.totalOutstanding)}</h4>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-striped table-bordered table-sm">
                            <thead className="table-dark">
                                <tr>
                                    <th>#</th>
                                    <th>Unit</th>
                                    <th>Block</th>
                                    <th>Owner</th>
                                    <th>Units Used</th>
                                    <th>Bill Amount</th>
                                    <th>Prev Balance</th>
                                    <th>Net Amount</th>
                                    <th>Paid</th>
                                    <th>Balance</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {report.bills.map((bill, idx) => (
                                    <tr key={bill.id}>
                                        <td>{idx + 1}</td>
                                        <td><strong>{bill.unitNumber}</strong></td>
                                        <td>{bill.blockName}</td>
                                        <td>{bill.ownerName}</td>
                                        <td>{bill.unitsConsumed}</td>
                                        <td>{formatCurrency(bill.totalAmount)}</td>
                                        <td>{formatCurrency(bill.previousBalance)}</td>
                                        <td><strong>{formatCurrency(bill.netAmount)}</strong></td>
                                        <td className="text-success">{formatCurrency(bill.amountPaid)}</td>
                                        <td className={parseFloat(bill.balanceAmount) > 0 ? 'text-danger fw-bold' : ''}>
                                            {formatCurrency(bill.balanceAmount)}
                                        </td>
                                        <td><span className={`badge ${getStatusBadge(bill.status)}`}>{bill.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Unit History */}
            {reportType === 'unit' && unitBills.length > 0 && (
                <div>
                    <h5>Bill History</h5>
                    <div className="table-responsive mb-4">
                        <table className="table table-striped table-bordered">
                            <thead className="table-dark">
                                <tr>
                                    <th>Quarter</th>
                                    <th>Bill No</th>
                                    <th>Units Used</th>
                                    <th>Rate</th>
                                    <th>Amount</th>
                                    <th>Prev Balance</th>
                                    <th>Net Amount</th>
                                    <th>Paid</th>
                                    <th>Balance</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {unitBills.map(bill => (
                                    <tr key={bill.id}>
                                        <td>{bill.quarterLabel}</td>
                                        <td><small>{bill.billNumber}</small></td>
                                        <td>{bill.unitsConsumed}</td>
                                        <td>{formatCurrency(bill.ratePerUnit)}</td>
                                        <td>{formatCurrency(bill.totalAmount)}</td>
                                        <td>{formatCurrency(bill.previousBalance)}</td>
                                        <td><strong>{formatCurrency(bill.netAmount)}</strong></td>
                                        <td className="text-success">{formatCurrency(bill.amountPaid)}</td>
                                        <td className={parseFloat(bill.balanceAmount) > 0 ? 'text-danger' : ''}>
                                            {formatCurrency(bill.balanceAmount)}
                                        </td>
                                        <td><span className={`badge ${getStatusBadge(bill.status)}`}>{bill.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h5>Payment History</h5>
                    <div className="table-responsive">
                        <table className="table table-striped table-bordered">
                            <thead className="table-dark">
                                <tr>
                                    <th>Receipt No</th>
                                    <th>Quarter</th>
                                    <th>Date</th>
                                    <th>Amount Paid</th>
                                    <th>Mode</th>
                                    <th>Transaction No</th>
                                    <th>Remarks</th>
                                </tr>
                            </thead>
                            <tbody>
                                {unitPayments.map(p => (
                                    <tr key={p.id}>
                                        <td>{p.receiptNumber}</td>
                                        <td>{p.quarterLabel}</td>
                                        <td>{formatDate(p.paymentDate)}</td>
                                        <td className="text-success fw-bold">{formatCurrency(p.amountPaid)}</td>
                                        <td>{p.paymentMode}</td>
                                        <td>{p.transactionNumber || '-'}</td>
                                        <td>{p.remarks || '-'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Reports;