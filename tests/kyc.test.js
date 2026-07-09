describe("KYC Validation Tests", () => {

  test("Customer must be at least 18 years old", () => {
    const age = 25;

    expect(age).toBeGreaterThanOrEqual(18);
  });

  test("Passport number should contain 9 characters", () => {
    const passport = "AB123456C";

    expect(passport.length).toBe(9);
  });

  test("Email should contain @ symbol", () => {
    const email = "johnsmith@email.com";

    expect(email).toContain("@");
  });

});