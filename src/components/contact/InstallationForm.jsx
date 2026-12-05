import { useState } from "react";
import {
  BUSINESS_TYPES,
  DEFAULT_WATER_SOURCE,
  WATER_SOURCES,
  businessTypeLabel,
  waterSourceLabel,
} from "../../data/servicePlans.js";
import {
  AddressField,
  ChoiceGroup,
  Field,
  NameEmailRow,
  RequestFooter,
  SubjectField,
  useFields,
  useMailHandoff,
  useSubject,
} from "./formParts.jsx";

const initialFields = {
  name: "",
  email: "",
  address: "",
  machine: "",
  waterFilter: "",
  notes: "",
};

/* Installation request: contact details, what kind of site it is, and the
 * machine and water supply going in — what decides the scope of the install. */
export default function InstallationForm() {
  const { fields, update } = useFields(initialFields);
  // No default: the site type sets the scope, so the visitor has to pick one.
  const [businessType, setBusinessType] = useState(null);
  const [waterSource, setWaterSource] = useState(DEFAULT_WATER_SOURCE);
  const mail = useMailHandoff();
  const subject = useSubject("Machine installation request");

  const handleSubmit = mail.submitWith(() => ({
    subject: subject.value,
    message: fields.notes,
    name: fields.name,
    email: fields.email,
    details: [
      "Service requested: Installation",
      `Business type: ${businessTypeLabel(businessType)}`,
      `Address: ${fields.address}`,
      `Machine: ${fields.machine}`,
      `Water source: ${waterSourceLabel(waterSource)}`,
      fields.waterFilter && `Water filtration: ${fields.waterFilter}`,
    ],
  }));

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="contact-form-card">
        <div className="contact-fields">
          <NameEmailRow fields={fields} update={update} />

          <ChoiceGroup
            label="Business type"
            name="business-type"
            onChange={setBusinessType}
            options={BUSINESS_TYPES}
            required
            value={businessType}
          />

          <AddressField onChange={update("address")} value={fields.address} />

          <Field label="Machine &amp; model">
            <input
              className="contact-input"
              name="machine"
              onChange={update("machine")}
              placeholder="e.g. La Marzocco Linea Mini"
              required
              type="text"
              value={fields.machine}
            />
          </Field>

          <ChoiceGroup
            label="Water source"
            name="water-source"
            onChange={setWaterSource}
            options={WATER_SOURCES}
            value={waterSource}
          />

          <Field label="Water filtration" optional>
            <input
              className="contact-input"
              name="waterFilter"
              onChange={update("waterFilter")}
              placeholder="e.g. BWT Bestmax, softener pouch, reverse osmosis"
              type="text"
              value={fields.waterFilter}
            />
          </Field>

          <SubjectField subject={subject} />

          <Field label="Site & setup notes" optional>
            <textarea
              className="contact-input contact-textarea"
              name="notes"
              onChange={update("notes")}
              placeholder="Counter space, power and drain access, timeline…"
              rows={5}
              value={fields.notes}
            />
          </Field>
        </div>

        <RequestFooter mail={mail} />
      </div>
    </form>
  );
}
