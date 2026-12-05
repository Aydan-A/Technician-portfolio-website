import InstallationForm from "../../components/contact/InstallationForm.jsx";
import ServiceSubpage from "../../components/services/ServiceSubpage.jsx";

export default function InstallationsPage() {
  return (
    <ServiceSubpage
      form={<InstallationForm />}
      intro="Setting up espresso machines at home or in the café, including plumbed-in water connections. Send the machine and site details, and I'll confirm what the install needs."
      lede="Tell me about the site and the machine going in. Usually a reply within 48 hours."
      section="Installations"
      title="Installations."
    />
  );
}
