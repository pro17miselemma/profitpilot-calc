import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2 solid #f97316',
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#c2410c',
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
    backgroundColor: '#ffedd5',
    padding: 12,
    borderRadius: 4,
    marginBottom: 10,
  },
  resultLabel: {
    fontSize: 11,
    color: '#9a3412',
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#c2410c',
  },
  breakEvenBox: {
    backgroundColor: '#dcfce7',
    padding: 12,
    borderRadius: 4,
    marginBottom: 10,
  },
  breakEvenLabel: {
    fontSize: 11,
    color: '#065f46',
    marginBottom: 4,
  },
  breakEvenValue: {
    fontSize: 20,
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

const BreakEvenPDF = ({ data, timestamp }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>ProfitPilot</Text>
        <Text style={styles.subtitle}>Break-Even Analysis Report</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Input Values</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Fixed Costs:</Text>
          <Text style={styles.value}>${data.fixedCosts || '0.00'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Variable Cost per Unit:</Text>
          <Text style={styles.value}>${data.variableCost || '0.00'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Selling Price per Unit:</Text>
          <Text style={styles.value}>${data.sellingPrice || '0.00'}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Results</Text>
        
        <View style={styles.breakEvenBox}>
          <Text style={styles.breakEvenLabel}>Break-Even Point</Text>
          <Text style={styles.breakEvenValue}>{data.breakEvenQuantity || 0} units</Text>
          <Text style={styles.breakEvenLabel}>You need to sell {data.breakEvenQuantity || 0} units to start making a profit.</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Contribution Margin</Text>
          <Text style={styles.resultValue}>${data.contributionMargin?.toFixed(2) || '0.00'}</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Break-Even Revenue</Text>
          <Text style={styles.resultValue}>${data.breakEvenRevenue?.toFixed(2) || '0.00'}</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Margin per Unit</Text>
          <Text style={styles.resultValue}>{data.marginPerUnit?.toFixed(1) || '0.0'}%</Text>
        </View>
      </View>

      <Text style={styles.timestamp}>Generated: {timestamp}</Text>
    </Page>
  </Document>
);

export default BreakEvenPDF;
