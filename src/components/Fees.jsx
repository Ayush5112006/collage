import React from 'react'
const Fees = () => {
  return (
    <div className="page">
      <h2>Fees</h2>
      <table>
        <tr><th>Class</th><th>Amount</th><th>Status</th></tr>
        <tr><td>10th</td><td>20000</td><td>Paid</td></tr>
        <tr><td>12th</td><td>25000</td><td>Pending</td></tr>
      </table>
    </div>
  )
}
export default Fees;
