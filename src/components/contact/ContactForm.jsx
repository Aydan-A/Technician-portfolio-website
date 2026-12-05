import { useState } from "react";
import {
  DEFAULT_WATER_SOURCE,
  PLAN_LOCATIONS,
  WATER_SOURCES,
  normalizePlan,
  planLabel,
  planSubject,
  servicesForLocation,
  waterSourceLabel,
} from "../../data/servicePlans.js";
import FilmingGuide from "./FilmingGuide.jsx";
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
  machineAge: "",
  waterFilter: "",
  message: "",
};

/* The repair request form — Repair, Preventative Maintenance and DIY
 * consultation, used on the Repair page and the Contact page. Twelve fields in
 * the order a technician would ask them, on one card, with no numbered
 * sections or per-section hints. The only progressive disclosure left is the
 * filming guide, which is folded away beside the upload it belongs to.
 *
 * `heading` renders the form's own title; pages that already introduce the
 * form (Repair) pass `heading={null}`. */
export default function ContactForm({
  heading = "Send a request",
  onPlanChange,
  plan,
}) {
  const { fields, update } = useFields(initialFields);
  const [waterSource, setWaterSource] = useState(DEFAULT_WATER_SOURCE);
  const [media, setMedia] = useState([]);
  const [videoLink, setVideoLink] = useState("");
  const mail = useMailHandoff();

  const activePlan = normalizePlan(plan);
  const serviceOptions = servicesForLocation(activePlan.location);
  // DIY consultation is delivered remotely — no technician travels to it.
  const isRemote = activePlan.service === "diy";
  const subject = useSubject(planSubject(activePlan));

  function updatePlan(patch) {
    onPlanChange?.(normalizePlan({ ...activePlan, ...patch }));
  }

  const handleSubmit = mail.submitWith(() => ({
    subject: subject.value,
    message: fields.message,
    name: fields.name,
    email: fields.email,
    details: [
      `Service requested: ${planLabel(activePlan)}`,
      fields.address && `Address: ${fields.address}`,
      fields.machine && `Machine: ${fields.machine}`,
      fields.machineAge && `Age: ${fields.machineAge}`,
      `Water source: ${waterSourceLabel(waterSource)}`,
      fields.waterFilter && `Water filtration: ${fields.waterFilter}`,
      videoLink && `Video link: ${videoLink}`,
      attachmentLine(media),
    ],
  }));

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="contact-form-card">
        {heading ? (
          <div className="contact-form-head">
            <h2 className="headline-sm text-[1.4rem] text-ink">{heading}</h2>
            <p className="contact-form-lede">
              The more of it you fill in, the closer I am to an answer before I
              arrive.
            </p>
          </div>
        ) : null}

        <div className="contact-fields">
          <NameEmailRow fields={fields} update={update} />

          <ChoiceGroup
            label="Machine location"
            name="plan-location"
            onChange={(location) => updatePlan({ location })}
            options={PLAN_LOCATIONS}
            value={activePlan.location}
          />

          {/* Remounting on a location change replays the enter animation. */}
          <div className="plan-choice-swap" key={activePlan.location}>
            <ChoiceGroup
              label="Service type"
              name="plan-service"
              onChange={(service) => updatePlan({ service })}
              options={serviceOptions}
              value={activePlan.service}
            />
          </div>

          {/* Remote DIY consultations do not need an address, so it relaxes to
              optional rather than disappearing. */}
          <AddressField
            onChange={update("address")}
            optional={isRemote}
            value={fields.address}
          />

          <div className="field-row field-row-wide">
            <Field label="Machine &amp; model" optional>
              <input
                className="contact-input"
                name="machine"
                onChange={update("machine")}
                placeholder="e.g. La Marzocco Linea Mini"
                type="text"
                value={fields.machine}
              />
            </Field>

            <Field label="Age" optional>
              <input
                className="contact-input"
                name="machineAge"
                onChange={update("machineAge")}
                placeholder="e.g. 4 years"
                type="text"
                value={fields.machineAge}
              />
            </Field>
          </div>

          {/* Water is the usual culprit, so it is asked for every request. */}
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

          <Field label="What the machine is doing">
            <textarea
              className="contact-input contact-textarea"
              name="message"
              onChange={update("message")}
              placeholder="Symptoms, when they started, anything you have already tried…"
              required
              rows={6}
              value={fields.message}
            />
          </Field>

          <MediaUpload
            items={media}
            onItemsChange={setMedia}
            onVideoLinkChange={setVideoLink}
            videoLink={videoLink}
          />

          {/* Folded away next to the upload it serves, instead of running as a
              second column beside the form. */}
          <details className="contact-disclosure">
            <summary className="contact-disclosure-summary">
              How to film a 20-second diagnostic clip
            </summary>
            <div className="contact-disclosure-body">
              <FilmingGuide />
            </div>
          </details>
        </div>

        <RequestFooter attachmentCount={media.length} mail={mail} />
      </div>
    </form>
  );
}
