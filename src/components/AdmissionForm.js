function AdmissionForm() {
  return (
    <section>
      <h2>Student Admission Form</h2>

      <form>
        <div>
          <label>Student Name:</label><br />
          <input type="text" placeholder="Enter Name" />
        </div>

        <br />

        <div>
          <label>Email:</label><br />
          <input type="email" placeholder="Enter Email" />
        </div>

        <br />

        <div>
          <label>Phone Number:</label><br />
          <input type="tel" placeholder="Enter Phone Number" />
        </div>

        <br />

        <div>
          <label>Select Course:</label><br />
          <select>
            <option>CSE</option>
            <option>ECE</option>
            <option>EEE</option>
            <option>Mechanical</option>
          </select>
        </div>

        <br />

        <button type="submit">Apply Now</button>
      </form>
    </section>
  );
}

export default AdmissionForm;
