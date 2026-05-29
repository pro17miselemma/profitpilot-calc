import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2 solid #3b82f6',
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e40af',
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
  resultBox: {
    backgroundColor: '#ecfdf5',
    padding: 12,
    borderRadius: 4,
    marginBottom: 10,
  },
  resultLabel: {
    fontSize: 11,
    color: '#065f46',
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 18,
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

const BasicProfitPDF = ({ data, timestamp }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>ProfitPilot</Text>
        <Text style={styles.subtitle}>Basic Profit Calculator Report</Text>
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
        <Text style={styles.sectionTitle}>Results</Text>
        
        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Gross Profit</Text>
          <Text style={styles.resultValue}>${data.grossProfit?.toFixed(2) || '0.00'}</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Profit Margin</Text>
          <Text style={styles.resultValue}>{data.profitMargin?.toFixed(2) || '0.00'}%</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Markup</Text>
          <Text style={styles.resultValue}>{data.markup?.toFixed(2) || '0.00'}%</Text>
        </View>
      </View>

      <Text style={styles.timestamp}>Generated: {timestamp}</Text>
    </Page>
  </Document>
);

export default BasicProfitPDF;
