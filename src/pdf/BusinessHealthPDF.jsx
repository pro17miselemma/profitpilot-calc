import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2 solid #10b981',
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#047857',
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
  healthBox: {
    backgroundColor: '#d1fae5',
    padding: 12,
    borderRadius: 4,
    marginBottom: 10,
  },
  healthLabel: {
    fontSize: 11,
    color: '#065f46',
    marginBottom: 4,
  },
  healthValue: {
    fontSize: 16,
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

const BusinessHealthPDF = ({ data, timestamp }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>ProfitPilot</Text>
        <Text style={styles.subtitle}>Business Health Report</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Input Values</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Hourly Rate:</Text>
          <Text style={styles.value}>${data.hourlyRate || '0.00'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Hours per Week:</Text>
          <Text style={styles.value}>{data.hoursPerWeek || '0'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Monthly Expenses:</Text>
          <Text style={styles.value}>${data.monthlyExpenses || '0.00'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Tax Rate:</Text>
          <Text style={styles.value}>{data.taxRate || '0'}%</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Results</Text>
        
        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Gross Monthly Income</Text>
          <Text style={styles.resultValue}>${data.grossMonthlyIncome?.toFixed(2) || '0.00'}</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Monthly Expenses</Text>
          <Text style={styles.resultValue}>${data.monthlyExpenses || '0.00'}</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Tax Liability</Text>
          <Text style={styles.resultValue}>${data.taxLiability?.toFixed(2) || '0.00'}</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Net Monthly Profit</Text>
          <Text style={styles.resultValue}>${data.netMonthlyProfit?.toFixed(2) || '0.00'}</Text>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>True Hourly Rate</Text>
          <Text style={styles.resultValue}>${data.trueHourlyRate?.toFixed(2) || '0.00'}/hr</Text>
        </View>

        <View style={styles.healthBox}>
          <Text style={styles.healthLabel}>Business Health</Text>
          <Text style={styles.healthValue}>{data.netMonthlyProfit > 0 ? 'Healthy' : 'Needs Attention'}</Text>
        </View>
      </View>

      <Text style={styles.timestamp}>Generated: {timestamp}</Text>
    </Page>
  </Document>
);

export default BusinessHealthPDF;
