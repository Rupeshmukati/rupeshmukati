import { useState } from "react";
import { Alert, Button, Form, Input, Select } from "antd";
import axios from "axios";
import SectionTitle from "../../components/SectionTitle";
import { useSelector } from "react-redux";

function Contact() {
  const { portfolioData } = useSelector((state) => state.root);
  const { contact = {} } = portfolioData || {};
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState(null);

  const onFinish = async (values) => {
    setSubmitting(true);
    setSubmissionFeedback(null);
    try {
      const { topic, ...enquiry } = values;
      const response = await axios.post("/api/portfolio/add-enquiry", {
        ...enquiry,
        projectDetails: topic
          ? `Topic: ${topic}\n\n${enquiry.projectDetails}`
          : enquiry.projectDetails,
      });
      if (!response.data.success) {
        setSubmissionFeedback({
          type: "error",
          message: response.data.message || "Unable to send your enquiry",
        });
        return;
      }

      form.resetFields();
      setSubmissionFeedback({
        type: response.data.emailSent === false ? "warning" : "success",
        message: response.data.message || "Your enquiry was sent",
      });
    } catch (error) {
      setSubmissionFeedback({
        type: "error",
        message:
          error.response?.data?.message || "Unable to send your enquiry",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="contact_section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <SectionTitle title="Let’s Connect" id="contact-title" />

      <div className="grid items-start gap-8 pb-10 md:grid-cols-2 md:gap-12">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
          <p className="mb-5 max-w-xl text-sm leading-6 text-white/70">
            Tell me a little about your project or opportunity, and I’ll get
            back to you.
          </p>
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            aria-busy={submitting}
          >
            <div className="grid gap-x-4 md:grid-cols-2">
              <Form.Item
                label="Your name"
                name="name"
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: "Please enter your name",
                  },
                  { max: 120, message: "Name must be 120 characters or fewer" },
                ]}
              >
                <Input
                  size="large"
                  autoComplete="name"
                  maxLength={120}
                  placeholder="Name"
                />
              </Form.Item>
              <Form.Item
                label="Email address"
                name="email"
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: "Please enter your email",
                  },
                  { type: "email", message: "Enter a valid email address" },
                  { max: 254, message: "Email must be 254 characters or fewer" },
                ]}
              >
                <Input
                  size="large"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="you@example.com"
                />
              </Form.Item>
              <Form.Item label="Phone number (optional)" name="phone">
                <Input
                  size="large"
                  autoComplete="tel"
                  maxLength={30}
                  placeholder="Phone number"
                />
              </Form.Item>
              <Form.Item label="I’m contacting you about" name="topic">
                <Select
                  className="contact-topic-select"
                  size="large"
                  allowClear
                  placeholder="Choose a topic (optional)"
                  options={[
                    { label: "A project", value: "A project" },
                    { label: "A job opportunity", value: "A job opportunity" },
                    { label: "Something else", value: "Something else" },
                  ]}
                />
              </Form.Item>
            </div>
            <Form.Item
              label="Message"
              name="projectDetails"
              className="!mb-0"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "Please describe your enquiry",
                },
                {
                  max: 5000,
                  message: "Message must be 5,000 characters or fewer",
                },
              ]}
            >
              <Input.TextArea
                size="large"
                rows={5}
                maxLength={5000}
                showCount
                placeholder="Tell me about your project or opportunity"
              />
            </Form.Item>
            {submissionFeedback && (
              <Alert
                className="mt-4"
                type={submissionFeedback.type}
                showIcon
                message={submissionFeedback.message}
                role="status"
              />
            )}
            <div className="mt-5">
              <Button
                type="primary"
                htmlType="submit"
                loading={submitting}
                className="contact-submit-button"
                icon={
                  submitting ? undefined : (
                    <i className="ri-send-plane-fill" aria-hidden="true"></i>
                  )
                }
              >
                {submitting ? "Sending…" : "Send message"}
              </Button>
            </div>
          </Form>
        </div>

        <div className="flex flex-col items-start gap-5">
          <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <h3 className="mb-2 text-lg font-semibold text-white">
              Contact details
            </h3>
            <p className="mb-5 text-sm leading-6 text-white/65">
              Prefer to get in touch directly? You can reach me using the
              details below.
            </p>
            <dl className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-5">
              {contact.email && (
                <div className="min-w-0">
                  <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/50">
                    <i
                      className="ri-mail-line text-base text-tertiary"
                      aria-hidden="true"
                    ></i>
                    Email
                  </dt>
                  <dd className="mb-0 mt-2 whitespace-nowrap text-sm text-white/85">
                    <a
                      href={`mailto:${contact.email}`}
                      className="transition-colors hover:text-tertiary"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
              )}
              {contact.mobile && (
                <div className="min-w-0">
                  <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/50">
                    <i
                      className="ri-phone-line text-base text-tertiary"
                      aria-hidden="true"
                    ></i>
                    Phone
                  </dt>
                  <dd className="mb-0 mt-2 text-sm text-white/85">
                    <a
                      href={`tel:${String(contact.mobile).replace(/[^\d+]/g, "")}`}
                      className="transition-colors hover:text-tertiary"
                    >
                      {contact.mobile}
                    </a>
                  </dd>
                </div>
              )}
              {contact.country && (
                <div className="min-w-0">
                  <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/50">
                    <i
                      className="ri-earth-line text-base text-tertiary"
                      aria-hidden="true"
                    ></i>
                    Country
                  </dt>
                  <dd className="mb-0 mt-2 text-sm text-white/85">
                    {contact.country}
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <lottie-player
            src="https://assets9.lottiefiles.com/packages/lf20_eroqjb7w.json"
            background="transparent"
            speed="1"
            loop
            autoplay
            aria-label="Contact animation"
          ></lottie-player>
        </div>
      </div>
    </section>
  );
}

export default Contact;
