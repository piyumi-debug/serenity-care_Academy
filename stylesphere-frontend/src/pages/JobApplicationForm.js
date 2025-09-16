import React from "react";
import {
    FaFileUpload, FaCheckCircle, FaUser, FaGraduationCap,
    FaBrain, FaEnvelopeOpenText
} from "react-icons/fa";
import { submitApplication } from "../api/applicationApi";
import Header from "../components/Header";

const JobApplicationForm = () => {
    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;

        const formData = new FormData();
        formData.append("fullName", form.fullName.value);
        formData.append("email", form.email.value);
        formData.append("phone", form.phone.value);
        formData.append("nic", form.nic.value);
        formData.append("qualification", form.qualification.value);
        formData.append("experience", form.experience.value);
        const skills = Array.from(form.querySelectorAll('input[name="skills"]:checked')).map(s => s.value);
        formData.append("skills", JSON.stringify(skills));
        formData.append("statement", form.statement.value);

        const resumeFile = form.resume.files[0];
        if (!resumeFile) {
            alert("Please upload your resume.");
            return;
        }
        formData.append("resume", resumeFile);

        // Append vacancyId and vacancyTitle (required by backend)
        formData.append("vacancyId", form.vacancyId.value);
        formData.append("vacancyTitle", form.vacancyTitle.value);

        try {
            await submitApplication(formData);
            alert("✅ Application submitted successfully!");
            form.reset();
        } catch (err) {
            alert("❌ Failed to submit application.");
            console.error(err);
        }
    };

    return (
        <>
            <Header/>
            <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-teal-100 py-6 px-3">
                <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-200 px-10 py-8">

                    <h1 className="text-2xl font-bold text-center text-teal-700 mb-3">
                        🧠 Mental Health Job Application
                    </h1>
                    <p className="text-center text-gray-600 mb-5 text-xs">
                        Apply below for your desired position.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6 text-sm">
                        {/* Personal Info */}
                        <section>
                            <div className="flex items-center gap-2 mb-2">
                                <FaUser className="text-sm text-indigo-600"/>
                                <h2 className="font-semibold text-indigo-700 bg-indigo-100 px-2 py-1 rounded">
                                    Personal Info
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {[
                                    {name: "fullName", label: "Full Name", type: "text", placeholder: "Your full name"},
                                    {name: "email", label: "Email", type: "email", placeholder: "you@example.com"},
                                    {name: "phone", label: "Phone", type: "tel", placeholder: "+94 712 345 678"},
                                    {name: "nic", label: "NIC/Passport", type: "text", placeholder: "Enter ID"}
                                ].map((field) => (
                                    <div key={field.name}>
                                        <label className="block font-medium mb-1">{field.label}</label>
                                        <input
                                            name={field.name}
                                            type={field.type}
                                            placeholder={field.placeholder}
                                            required={field.name !== "nic"}
                                            className="w-full px-2 py-1 border border-gray-300 rounded bg-gray-50 focus:ring-1 focus:ring-indigo-400"
                                        />
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Education */}
                        <section>
                            <div className="flex items-center gap-2 mb-2">
                                <FaGraduationCap className="text-sm text-indigo-600"/>
                                <h2 className="font-semibold text-indigo-700 bg-indigo-100 px-2 py-1 rounded">
                                    Education & Experience
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-medium mb-1">Qualification</label>
                                    <select name="qualification" required
                                            className="w-full p-1 border rounded bg-white">
                                        <option value="">Select</option>
                                        <option>Bachelor in Psychology</option>
                                        <option>Diploma in Counseling</option>
                                        <option>Nursing (Mental Health)</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block font-medium mb-1">Experience</label>
                                    <select name="experience" required className="w-full p-1 border rounded bg-white">
                                        <option value="">Select</option>
                                        <option>Internship</option>
                                        <option>1–3 Years</option>
                                        <option>3–5 Years</option>
                                        <option>5+ Years</option>
                                    </select>
                                </div>
                            </div>
                        </section>

                        {/* Skills */}
                        <section>
                            <div className="flex items-center gap-2 mb-2">
                                <FaBrain className="text-sm text-purple-600"/>
                                <h2 className="font-semibold text-purple-700 bg-purple-100 px-2 py-1 rounded">
                                    Core Skills
                                </h2>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    "Crisis Management", "Patient Support", "Mental Health Assessment",
                                    "Suicide Prevention", "Active Listening", "Stress Handling"
                                ].map(skill => (
                                    <label key={skill}
                                           className="flex items-center gap-2 bg-gray-100 px-2 py-1 rounded border">
                                        <input type="checkbox" name="skills" value={skill} className="accent-teal-500"/>
                                        <span>{skill}</span>
                                    </label>
                                ))}
                            </div>
                        </section>

                        {/* Motivation */}
                        <section>
                            <div className="flex items-center gap-2 mb-2">
                                <FaEnvelopeOpenText className="text-sm text-pink-600"/>
                                <h2 className="font-semibold text-pink-700 bg-pink-100 px-2 py-1 rounded">
                                    Personal Statement
                                </h2>
                            </div>
                            <textarea
                                name="statement"
                                rows="4"
                                placeholder="Why are you a good fit?"
                                required
                                className="w-full p-2 border rounded bg-white resize-none"
                            ></textarea>
                        </section>

                        {/* Upload */}
                        <section>
                            <label className="block font-medium mb-1">Upload Resume</label>
                            <label
                                className="flex items-center gap-2 border border-dashed border-indigo-300 bg-indigo-50 p-2 rounded cursor-pointer">
                                <FaFileUpload className="text-indigo-600"/>
                                Upload CV (.pdf/.docx)
                                <input name="resume" type="file" accept=".pdf,.doc,.docx" required className="hidden"/>
                            </label>
                        </section>

                        {/* Hidden fields for vacancyId and vacancyTitle */}
                        <input type="hidden" name="vacancyId" value="12345"/>
                        <input type="hidden" name="vacancyTitle" value="Mental Health Counselor"/>

                        {/* Submit */}
                        <div className="text-center">
                            <button
                                type="submit"
                                className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-full text-sm font-medium"
                            >
                                ✅ Submit Application
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default JobApplicationForm;
