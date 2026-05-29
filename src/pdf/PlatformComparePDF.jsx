import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2 solid #8b5cf6',
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6d28d9',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 12,
    color: '#6b7280',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 10,
    backgroundColor: '#f3f4f6',
    padding: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    padding: 8,
    backgroundColor: '#f9fafb',
  },
  label: {
    fontSize: 12,
    color: '#4b5563',
  },
  value: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#ede9fe',
    padding: 8,
    marginBottom: 5,
  },
  tableHeaderCell: {
    flex: 1,
    fontSize: 11,
    fontWeight: 'bold',
    color: '#5b21b6',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: '#faf5ff',
    marginBottom: 3,
  },
  tableCell: {
    flex: 1,
    fontSize: 11,
    color: '#1f2937',
  },
  bestRow: {
    backgroundColor: '#dcfce7',
  },
  summaryBox: {
    backgroundColor: '#ecfdf5',
    padding: 12,
    borderRadius: 4,
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 11,
    color: '#065f46',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#047857',
  },
  timestamp: {
    fontSize: 10,
    color: '#9ca3af',
    marginTop: 20,
    textAlign: 'center',
  },
});

const PlatformComparePDF = ({ data, timestamp }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>ProfitPilot</Text>
        <Text style={styles.subtitle}>Platform Comparison Report</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Input Values</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Product Cost:</Text>
          <Text style={styles.value}>${data.productCost || '0.00'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Selling Price:</Text>
          <Text style={styles.value}>${data.sellingPrice || '0.00'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Shipping Cost:</Text>
          <Text style={styles.value}>${data.shippingCost || '0.00'}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Platform Comparison</Text>
        
        <View style={styles.tableHeader}>
          <Text style={styles.tableHeaderCell}>Platform</Text>
          <Text style={styles.tableHeaderCell}>Fee</Text>
          <Text style={styles.tableHeaderCell}>Net Profit</Text>
        </View>

        {data.platformResults?.map((platform, index) => (
          <View key={index} style={[styles.tableRow, platform.isBest && styles.bestRow]}>
            <Text style={styles.tableCell}>{platform.name}</Text>
            <Text style={styles.tableCell}>${platform.fee?.toFixed(2) || '0.00'}</Text>
            <Text style={styles.tableCell}>${platform.netProfit?.toFixed(2) || '0.00'}</Text>
          </View>
        ))}
      </View>

      {data.bestPlatform && (
        <View style={styles.section}>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>Recommended Platform</Text>
            <Text style={styles.summaryValue}>{data.bestPlatform.name}</Text>
            <Text style={styles.summaryLabel}>Highest Net Profit</Text>
            <Text style={styles.summaryValue}>${data.bestPlatform.netProfit?.toFixed(2) || '0.00'}</Text>
          </View>
        </View>
      )}

      <Text style={styles.timestamp}>Generated: {timestamp}</Text>
    </Page>
  </Document>
);

export default PlatformComparePDF;
