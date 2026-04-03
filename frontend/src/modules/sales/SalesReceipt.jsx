import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Printer, ArrowLeft, Download } from 'lucide-react';

const SalesReceipt = () => {
  const { id } = useParams();
  const [sale, setSale] = useState(null);
  const { user: currentUser } = useAuth();

  useEffect(() => {
    const fetchSale = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/sales/${id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        setSale(data);
      } catch (error) {
        console.error('Error fetching sale for receipt:', error);
      }
    };
    fetchSale();
  }, [id, currentUser]);

  const handlePrint = () => {
    window.print();
  };

  if (!sale) return null;

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-10 flex flex-col items-center">
      
      {/* Control Bar (Hidden on Print) */}
      <div className="w-full max-w-[400px] flex justify-between mb-8 print:hidden">
         <Link to={`/sales/view/${id}`} className="text-slate-500 hover:text-white flex items-center gap-2 font-bold text-xs uppercase tracking-widest transition-colors">
            <ArrowLeft size={16} /> Back
         </Link>
         <button onClick={handlePrint} className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-indigo-500/20 active:scale-95 transition-all">
            <Printer size={16} /> Execute Print
         </button>
      </div>

      {/* Thermal Receipt (80mm width simulation) */}
      <div className="bg-white text-black p-6 w-full max-w-[380px] shadow-2xl font-mono text-[12px] leading-tight print:shadow-none print:m-0">
         
         {/* Shop Branding */}
         <div className="text-center mb-6 space-y-1">
            <h1 className="text-xl font-black tracking-tighter uppercase">E-ZAKARIE CLOTHING</h1>
            <p className="font-bold">Mogadishu, Somalia</p>
            <p>Tel: +252 61 XXX XXXX</p>
            <div className="border-b border-dashed border-black my-4"></div>
            <p className="text-sm font-black underline uppercase">Sales Receipt</p>
         </div>

         {/* Meta Data */}
         <div className="flex justify-between mb-1">
            <span>Date:</span>
            <span>{new Date(sale.saleDate).toLocaleDateString()}</span>
         </div>
         <div className="flex justify-between mb-1">
            <span>Time:</span>
            <span>{new Date(sale.saleDate).toLocaleTimeString()}</span>
         </div>
         <div className="flex justify-between mb-1">
            <span>Invoice:</span>
            <span className="font-bold">#{sale.invoiceNumber}</span>
         </div>
         <div className="flex justify-between mb-1">
            <span>Cashier:</span>
            <span>{sale.seller?.name || 'Admin'}</span>
         </div>
         <div className="flex justify-between mb-1">
            <span>Client:</span>
            <span className="font-bold truncate max-w-[150px] uppercase text-[11px] font-sans tracking-tight">
               {sale.customer?.name || 'Walk-in Guest'}
            </span>
         </div>

         <div className="border-b border-dashed border-black my-4"></div>

         {/* Items Table */}
         <table className="w-full text-left">
            <thead>
               <tr className="border-b border-black">
                  <th className="py-1">DESCRIPTION</th>
                  <th className="py-1 text-center">QTY</th>
                  <th className="py-1 text-right">TOTAL</th>
               </tr>
            </thead>
            <tbody>
               {sale.items.map((item, idx) => (
                  <tr key={idx} className="align-top">
                     <td className="py-2 pr-2">
                        <div className="font-bold">{item.product?.name}</div>
                        <div className="text-[10px]">@{item.price}</div>
                     </td>
                     <td className="py-2 text-center font-bold">{item.quantity}</td>
                     <td className="py-2 text-right font-black">${item.subtotal}</td>
                  </tr>
               ))}
            </tbody>
         </table>

         <div className="border-b border-dashed border-black my-4"></div>

         {/* Financial Summary */}
         <div className="space-y-1 text-sm">
            <div className="flex justify-between">
               <span>SUBTOTAL:</span>
               <span>${sale.totalAmount}</span>
            </div>
            <div className="flex justify-between font-black border-t border-black pt-2 text-lg">
               <span>TOTAL PAYABLE:</span>
               <span>${sale.totalAmount}</span>
            </div>
            <div className="flex justify-between">
               <span>CASH PAID:</span>
               <span>${sale.paidAmount}</span>
            </div>
            <div className="flex justify-between italic">
               <span>CHANGE:</span>
               <span>${sale.changeAmount}</span>
            </div>
         </div>

         <div className="border-b border-dashed border-black my-6"></div>

         {/* Footer */}
         <div className="text-center font-black uppercase tracking-tighter">
            <p className="mb-2">Thank you for shopping!</p>
            <p className="text-[10px] bg-black text-white px-2 py-1 inline-block">No Refund / Exchange within 3 Days</p>
            <div className="mt-4 flex flex-col items-center">
               <div className="w-20 h-20 bg-slate-100 flex items-center justify-center opacity-30">
                  <Download size={32} />
               </div>
               <p className="text-[8px] mt-2 text-slate-500">Scan for e-Verification</p>
            </div>
         </div>

      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body * {
            visibility: hidden;
            background-color: white !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          .bg-white {
             background-color: white !important;
             color: black !important;
             box-shadow: none !important;
          }
          .p-6 {
             padding: 0 !important;
          }
          .min-h-screen {
             min-height: 0 !important;
             background-color: white !important;
          }
          div, table, tr, td, th {
            visibility: visible;
          }
          /* Control the thermal paper width */
          @page {
             size: 80mm auto;
             margin: 0;
          }
          .max-w-\\[380px\\] {
             max-width: 100% !important;
             width: 100% !important;
          }
        }
      `}} />
    </div>
  );
};

export default SalesReceipt;
