import jsPDF from 'jspdf';
import { formatDate } from './helpers';

export const exportRecommendationPDF = (recommendation) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  // Title
  doc.setFontSize(20);
  doc.setTextColor(22, 101, 52); // Green
  doc.text('Farmer Crop Advisory Report', pageWidth / 2, y, { align: 'center' });
  y += 10;

  // Date and location
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${formatDate(recommendation.createdAt)}`, pageWidth / 2, y, { align: 'center' });
  y += 5;
  doc.text(`Location: ${recommendation.city}`, pageWidth / 2, y, { align: 'center' });
  y += 10;

  // Line separator
  doc.setDrawColor(34, 197, 94);
  doc.setLineWidth(0.5);
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  // Weather Summary
  if (recommendation.weatherData) {
    doc.setFontSize(14);
    doc.setTextColor(22, 101, 52);
    doc.text('Weather Conditions', 20, y);
    y += 8;
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    doc.text(`Temperature: ${recommendation.weatherData.temp}°C`, 25, y); y += 6;
    doc.text(`Humidity: ${recommendation.weatherData.humidity}%`, 25, y); y += 6;
    doc.text(`Rainfall: ${recommendation.weatherData.rainfall} mm`, 25, y); y += 6;
    doc.text(`Wind Speed: ${recommendation.weatherData.windSpeed} m/s`, 25, y); y += 10;
  }

  // Soil Info
  if (recommendation.soilId) {
    doc.setFontSize(14);
    doc.setTextColor(22, 101, 52);
    doc.text('Soil Information', 20, y);
    y += 8;
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    const soil = recommendation.soilId;
    doc.text(`Type: ${soil.soilType} | pH: ${soil.ph} | Season: ${soil.season}`, 25, y); y += 6;
    doc.text(`N: ${soil.nitrogen} mg/kg | P: ${soil.phosphorus} mg/kg | K: ${soil.potassium} mg/kg`, 25, y); y += 6;
    doc.text(`Moisture: ${soil.moisture}%`, 25, y); y += 10;
  }

  // Separator
  doc.setDrawColor(34, 197, 94);
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  // Crop Recommendations
  doc.setFontSize(14);
  doc.setTextColor(22, 101, 52);
  doc.text('Crop Recommendations', 20, y);
  y += 10;

  if (recommendation.crops && recommendation.crops.length > 0) {
    recommendation.crops.forEach((crop, index) => {
      // Check if we need a new page
      if (y > 250) {
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(12);
      doc.setTextColor(22, 101, 52);
      doc.text(`${index + 1}. ${crop.cropName} (Score: ${crop.score}/100)`, 25, y);
      y += 7;

      doc.setFontSize(9);
      doc.setTextColor(60, 60, 60);

      doc.text(`Growing Duration: ${crop.growingDuration}`, 30, y); y += 5;
      doc.text(`Water Requirement: ${crop.waterRequirement}`, 30, y); y += 5;
      doc.text(`Expected Yield: ${crop.expectedYield}`, 30, y); y += 5;

      // Wrap long text for fertilizer and reason
      const fertLines = doc.splitTextToSize(`Fertilizer: ${crop.fertilizer}`, pageWidth - 55);
      fertLines.forEach(line => { doc.text(line, 30, y); y += 5; });

      const reasonLines = doc.splitTextToSize(`Reason: ${crop.reason}`, pageWidth - 55);
      reasonLines.forEach(line => { doc.text(line, 30, y); y += 5; });

      y += 5;
    });
  }

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text('Farmer Crop Advisory System', pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });
  }

  // Save PDF
  doc.save(`crop-recommendation-${recommendation.city}-${new Date().toISOString().slice(0,10)}.pdf`);
};
