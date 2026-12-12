import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generatePDFReport = (role, user, stats, lots) => {
  try {
    console.log('🟢 Generating PDF for role:', role);

    const doc = new jsPDF();

    // ========== HEADER BANNER ==========
    doc.setFillColor(15, 110, 74);
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('ScrapConnect', 14, 20);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text(`${role.toUpperCase()} AUDIT REPORT`, 14, 30);

    // ========== USER INFO ==========
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(10);
    const dateStr = new Date().toLocaleString('en-IN');

    const userName = user?.name || user?.fullName || 'N/A';
    const userEmail = user?.email || user?.loginId || 'N/A';

    doc.text(`Generated on: ${dateStr}`, 14, 50);
    doc.text(`Name: ${userName}`, 14, 56);
    doc.text(`Email/ID: ${userEmail}`, 14, 62);

    // ========== SUMMARY BOX ==========
    doc.setDrawColor(15, 110, 74);
    doc.setFillColor(240, 250, 245);
    doc.roundedRect(14, 70, 182, 35, 3, 3, 'FD');

    doc.setTextColor(15, 110, 74);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Summary', 18, 80);

    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);
    doc.setFont('helvetica', 'normal');

    let statText = '';
    if (role === 'user') {
      statText = `Total Uploads: ${stats.uploads}  |  Total Earned: Rs. ${stats.earnings}  |  CO2 Saved: ${stats.co2} kg`;
    } else if (role === 'kabadiwala') {
      statText = `Total Collected: ${stats.collected}  |  Total Earnings: Rs. ${stats.earnings}  |  Pending Deliveries: ${stats.pending}`;
    } else {
      statText = `Lots Processed: ${stats.processed}  |  Total Paid: Rs. ${stats.paid}  |  Total Weight: ${stats.weight} kg`;
    }
    doc.text(statText, 18, 90);

    // ========== TABLE HEADER ==========
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 110, 74);
    doc.text('Detailed Transaction History', 14, 120);

    // ========== BUILD TABLE DATA ==========
    let tableColumn = [];
    
    if (role === 'user') {
      tableColumn = ['Date', 'Lot ID', 'Material', 'Weight', 'Status', 'Collector', 'Recycler', 'Amount'];
    } else if (role === 'kabadiwala') {
      tableColumn = ['Date', 'Lot ID', 'Material', 'Weight', 'Status', 'User', 'Recycler', 'Amount'];
    } else {
      tableColumn = ['Date', 'Lot ID', 'Material', 'Weight', 'Status', 'Kabadiwala', 'User', 'Amount'];
    }

    const tableRows = (lots || []).map((lot) => {
      const date = lot.createdAt
        ? new Date(lot.createdAt).toLocaleDateString('en-IN')
        : 'N/A';
      const amount =
        lot.finalPrice || lot.agreedPrice || lot.estimatedPrice || 0;
      const weight =
        lot.finalWeight || lot.actualWeight || lot.estimatedWeight || 0;
        
      // ✅ FIXED: Looking for 'fullName' instead of 'name'
      const collectorName = lot.collector?.fullName || lot.collector?.name || 'Pending';
      const recyclerName = lot.recycler?.fullName || lot.recycler?.name || 'Pending';
      const uploaderName = lot.generator?.fullName || lot.generator?.name || 'N/A';

      if (role === 'user') {
        return [date, lot.scrapLotId || 'N/A', lot.material || 'N/A', `${weight}kg`, lot.status, collectorName, recyclerName, `Rs.${amount}`];
      } else if (role === 'kabadiwala') {
        return [date, lot.scrapLotId || 'N/A', lot.material || 'N/A', `${weight}kg`, lot.status, uploaderName, recyclerName, `Rs.${amount}`];
      } else {
        return [date, lot.scrapLotId || 'N/A', lot.material || 'N/A', `${weight}kg`, lot.status, collectorName, uploaderName, `Rs.${amount}`];
      }
    });

    if (tableRows.length === 0) {
      tableRows.push(['No data', '-', '-', '-', '-', '-', '-', '-']);
    }

    // ========== RENDER TABLE ==========
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 125,
      theme: 'grid',
      headStyles: {
        fillColor: [15, 110, 74],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
      },
      alternateRowStyles: { fillColor: [245, 255, 250] },
      styles: { fontSize: 8, cellPadding: 3 },
    });

    // ========== FOOTER ON EVERY PAGE ==========
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text('ScrapConnect - Chain of Custody Audit Report', 14, 290);
      doc.text(`Page ${i} of ${pageCount}`, 196, 290, { align: 'right' });
    }

    // ========== SAVE ==========
    const filename = `ScrapConnect_${role}_${Date.now()}.pdf`;
    doc.save(filename);

    console.log('✅ PDF saved:', filename);
  } catch (error) {
    console.error('❌ PDF Generation Error:', error);
    alert(`PDF Error: ${error.message}`);
  }
};