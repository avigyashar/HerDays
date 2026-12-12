const terms = [
  ["What HerDays is", "A student project for tracking menstrual cycles. It is still in development."],
  ["Not medical advice", "Estimates can be wrong. HerDays does not diagnose conditions and must not be used for contraception or to plan or avoid pregnancy. See a doctor about any change that worries you."],
  ["What we store", "Your name, email, a hashed password, the date your account was created and the period details you enter."],
  ["Who can see it", "Other users and in-app admins cannot open your logs. Whoever runs the database server has technical access to it. We do not share your data with third parties."],
  ["Your account", "Keep your password private. Because this is a course project, data may be reset, so do not rely on it as your only record."],
];

export default function Terms() {
  return (
    <>
      <h1>Terms and conditions</h1>
      {terms.map(([heading, text]) => (
        <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
      ))}
    </>
  );
}
