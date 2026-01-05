'use client';

/**
 * PDF Export Component
 * Generates and downloads CV as PDF
 */

import { useState } from 'react';

export function PDFExport() {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);

    try {
      // Use browser's print to PDF - simplest and most reliable method
      // For production, you can:
      // 1. Use @react-pdf/renderer for custom PDF generation
      // 2. Use a dedicated API endpoint (e.g., Puppeteer)
      // 3. Use services like PDFShift or HTML2PDF

      window.print();
    } catch (error) {
      console.error('PDF export error:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={loading}
      className="fixed top-20 right-4 z-40 px-4 py-2 bg-green-600 text-white rounded-lg shadow-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center gap-2 print:hidden"
      title="Download CV as PDF"
    >
      {loading ? (
        <>
          <span className="animate-spin">⏳</span>
          Generating...
        </>
      ) : (
        <>
          <span>📄</span>
          Export PDF
        </>
      )}
    </button>
  );
}

// For more advanced PDF generation, you can create a PDF document:
// This example shows how to use @react-pdf/renderer if needed in the future

/*
import { Document, Page, Text, View, StyleSheet, PDFDownloadLink } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  section: {
    marginBottom: 15,
  },
});

const CVDocument = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>Aniruth Ketsakul</Text>
      <Text>FullStack Developer</Text>
    </Page>
  </Document>
);

export function PDFDownloadLink() {
  return (
    <PDFDownloadLink document={<CVDocument />} fileName="aniruth-ketsakul-cv.pdf">
      {({ loading }) => (loading ? 'Loading...' : 'Download CV')}
    </PDFDownloadLink>
  );
}
*/
