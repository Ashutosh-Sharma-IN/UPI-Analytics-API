export function parseProtectedStatementDemo() {
return {
success: true,
method: 'idfc-protected',
bankDetected: 'IDFC FIRST Bank (Protected)',
confidence: 85,
statement: {
accountNumber: 'IDFC****901',
bankName: 'IDFC FIRST Bank',
statementPeriod: { from: '01/12/2024', to: '31/12/2024' },
openingBalance: 50000,
closingBalance: 62370,
totalCredits: 20150,
totalDebits: 7780,
transactions: []
}
};
}