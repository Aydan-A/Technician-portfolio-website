import { useState } from "react";
import { PLAN_LOCATIONS } from "../../data/servicePlans.js";
import MediaUpload from "./MediaUpload.jsx";
import {
  AddressField,
  ChoiceGroup,
  Field,
  NameEmailRow,
  RequestFooter,
  SubjectField,
  attachmentLine,
  useFields,
  useMailHandoff,
  useSubject,
} from "./formParts.jsx";

const initialFields = {
  name: "",
  email: "",
  address: "",
  machine: "",
  idea: "",
};

const SUBJECTS = {
  home: "Panel mod request",
  cafe: "Commercial panel mod request",
};

/* Panel Mods request: the usual contact and machine details, then the design
 * itself — a description and an optional picture of the pattern or finish. */
export default function PanelModsForm() {
  const { fields, update } = useFields(initialFields);
  const [location, setLocation] = useState(PLAN_LOCATIONS[0].id);
  const [references, setReferences] = useState([]);
  const mail = useMailHandoff();
  const subject = useSubject(SUBJECTS[location]);

  const handleSubmit = mail.submitWith(() => ({
    subject: subject.value,
    message: fields.idea,
    name: fields.name,
    email: fields.email,
    details: [
      "Service requested: Panel Mods",
      `Machine location: ${PLAN_LOCATIONS.find((item) => item.id === location).label}`,
      `Address: ${fields.address}`,
      fields.machine && `Machine: ${fields.machine}`,
      attachmentLine(references),
    ],
  }));

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="contact-form-card">
        <div className="contact-fields">
          <NameEmailRow fields={fields} update={update} />

          <ChoiceGroup
            label="Machine location"
            name="panel-location"
            onChange={setLocation}
            options={PLAN_LOCATIONS}
            value={location}
          />

          <AddressField onChange={update("address")} value={fields.address} />

          <Field label="Machine &amp; model" optional>
            <input
              className="contact-input"
              name="machine"
              onChange={update("machine")}
              placeholder="e.g. Rocket Appartamento"
              type="text"
              value={fields.machine}
            />
          </Field>

          <SubjectField subject={subject} />

          <Field label="Explain what is in your mind">
            <textarea
              className="contact-input contact-textarea"
              name="idea"
              onChange={update("idea")}
              placeholder="Design direction, colours and finishes, which panels you want changed…"
              required
              rows={6}
              value={fields.idea}
            />
          </Field>

          <MediaUpload
            imagesOnly
            items={references}
            label="Design reference"
            onItemsChange={setReferences}
            optional
          />
        </div>

        <RequestFooter attachmentCount={references.length} mail={mail} />
      </div>
    </form>
  );
}
