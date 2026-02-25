import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportToPDF = async (title, contentElement) => {
  try {
    // Create a temporary container for the content
    const tempContainer = document.createElement('div');
    tempContainer.style.position = 'absolute';
    tempContainer.style.left = '-9999px';
    tempContainer.style.width = '210mm'; // A4 width
    tempContainer.style.padding = '20mm';
    tempContainer.style.fontFamily = 'Arial, sans-serif';
    tempContainer.style.fontSize = '12px';
    tempContainer.style.lineHeight = '1.6';
    tempContainer.style.color = '#000';
    tempContainer.style.backgroundColor = '#fff';
    
    // Clone the content
    const clonedContent = contentElement.cloneNode(true);
    tempContainer.appendChild(clonedContent);
    document.body.appendChild(tempContainer);
    
    // Convert to canvas
    const canvas = await html2canvas(tempContainer, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    });
    
    // Remove temporary container
    document.body.removeChild(tempContainer);
    
    // Create PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;
    
    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    
    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }
    
    // Save PDF
    const fileName = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_export.pdf`;
    pdf.save(fileName);
    
    return { success: true };
  } catch (error) {
    console.error('Error exporting PDF:', error);
    return { success: false, error: error.message };
  }
};

export const exportDocumentToPDF = async (document) => {
  try {
    // Get the editor content
    const editorElement = document.querySelector('.ql-editor');
    
    if (!editorElement) {
      throw new Error('Editor content not found');
    }
    
    return await exportToPDF(document.title, editorElement);
  } catch (error) {
    console.error('Error exporting document to PDF:', error);
    return { success: false, error: error.message };
  }
};
