import React, { useCallback, useState } from 'react';
import { type SignatureData } from '../types';
import { CheckIcon, SaveIcon, ResetIcon } from './icons';

interface SignatureFormProps {
    data: SignatureData;
    onUpdate: (field: keyof SignatureData, value: string) => void;
    onSaveAsDefault: () => void;
    onReset: () => void;
    isSaved: boolean;
}

const InputField: React.FC<{
    label: string;
    name: keyof SignatureData;
    value: string;
    placeholder: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ label, name, value, placeholder, onChange }) => (
    <div>
        <label htmlFor={name} className='block text-sm font-medium text-slate-700 mb-1'>
            {label}
        </label>
        <input
            type="text"
            id={name}
            name={name}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        />
    </div>
);

const TextAreaField: React.FC<{
    label: string;
    name: keyof SignatureData;
    value: string;
    placeholder: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}> = ({ label, name, value, placeholder, onChange }) => (
    <div>
        <label htmlFor={name} className='block text-sm font-medium text-slate-700 mb-1'>
            {label}
        </label>
        <textarea
            id={name}
            name={name}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            rows={4}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        />
    </div>
);


export const SignatureForm: React.FC<SignatureFormProps> = ({ data, onUpdate, onSaveAsDefault, onReset, isSaved }) => {
    const [iconsExpanded, setIconsExpanded] = useState(false);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        onUpdate(name as keyof SignatureData, value);
    }, [onUpdate]);
    
    const iconFields: { label: string; name: keyof SignatureData }[] = [
        { label: "Mobile Icon URL", name: "mobileIcon" },
        { label: "Mobile Icon 2 URL", name: "mobileIcon2" },
        { label: "Email Icon URL", name: "emailIcon" },
        { label: "Address Icon URL", name: "addressIcon" },
        { label: "Company Phone Icon URL", name: "companyPhoneIcon" },
        { label: "Website Icon URL", name: "companyWebsiteIcon" },
        { label: "Facebook Icon URL", name: "facebookIcon" },
        { label: "YouTube Icon URL", name: "youtubeIcon" },
        { label: "Twitter Icon URL", name: "twitterIcon" },
        { label: "LinkedIn Icon URL", name: "linkedinIcon" },
    ];


    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold mb-6 text-slate-800">Your Details</h2>
            <div className="space-y-6">
                
                <div className="space-y-4">
                    <h3 className="text-lg font-medium text-slate-700 border-b pb-2">Personal Information</h3>
                    <InputField label="Full Name" name="name" value={data.name} placeholder="e.g., Jane Smith" onChange={handleChange} />
                    <InputField label="Position" name="position" value={data.position} placeholder="e.g., Software Engineer" onChange={handleChange} />
                    <InputField label="Title / Department" name="title" value={data.title} placeholder="e.g., Marketing Manager" onChange={handleChange} />
                    <InputField label="Mobile Phone" name="phone" value={data.phone} placeholder="e.g., +1 987-654-3210" onChange={handleChange} />
                    <InputField label="Mobile Phone 2" name="phone2" value={data.phone2} placeholder="e.g., +1 123-456-7890" onChange={handleChange} />
                    <InputField label="Email Address" name="email" value={data.email} placeholder="e.g., jane.smith@innovate.com" onChange={handleChange} />
                    <InputField label="Address" name="address" value={data.address} placeholder="e.g., 456 Innovation Drive, Tech City" onChange={handleChange} />
                </div>
                
                <div className="space-y-4">
                    <h3 className="text-lg font-medium text-slate-700 border-b pb-2">Company & Social Links</h3>
                    <InputField label="Company Phone" name="companyPhone" value={data.companyPhone} placeholder="e.g., (123) 456-7890" onChange={handleChange} />
                    <InputField label="Company Website" name="website" value={data.website} placeholder="e.g., www.innovate.com" onChange={handleChange} />
                    <InputField label="Facebook URL" name="facebook" value={data.facebook} placeholder="https://facebook.com/..." onChange={handleChange} />
                    <InputField label="YouTube URL" name="youtube" value={data.youtube} placeholder="https://youtube.com/..." onChange={handleChange} />
                    <InputField label="Twitter URL" name="twitter" value={data.twitter} placeholder="https://twitter.com/..." onChange={handleChange} />
                    <InputField label="LinkedIn URL" name="linkedin" value={data.linkedin} placeholder="https://linkedin.com/in/..." onChange={handleChange} />
                </div>

                <div className="space-y-4">
                     <h3 className="text-lg font-medium text-slate-700 border-b pb-2">Company Logo</h3>
                     <InputField 
                        label="Company Logo URL" 
                        name="imageUrl" 
                        value={data.imageUrl || ''} 
                        placeholder="Paste image URL here (e.g., https://.../logo.png)" 
                        onChange={handleChange} 
                     />
                </div>

                <div className="space-y-4">
                     <h3 className="text-lg font-medium text-slate-700 border-b pb-2">Disclaimer</h3>
                    <TextAreaField label="Disclaimer Text" name="disclaimer" value={data.disclaimer} placeholder="e.g., This message is confidential..." onChange={handleChange} />
                </div>

                 <div className="border-t pt-4">
                    <button 
                        onClick={() => setIconsExpanded(!iconsExpanded)}
                        className="w-full text-left"
                        aria-expanded={iconsExpanded}
                    >
                        <h3 className="text-lg font-medium text-slate-700 flex justify-between items-center">
                            <span>Customize Icons</span>
                            <svg className={`w-5 h-5 transition-transform ${iconsExpanded ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </h3>
                    </button>
                    {iconsExpanded && (
                         <div className="mt-4 grid grid-cols-1 gap-4">
                           {iconFields.map(field => (
                               <InputField
                                   key={field.name}
                                   label={field.label}
                                   name={field.name}
                                   value={data[field.name]}
                                   placeholder="Paste image URL here"
                                   onChange={handleChange}
                               />
                           ))}
                        </div>
                    )}
                </div>

                <div className="border-t pt-6 mt-6 flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={onSaveAsDefault}
                        className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-2 font-semibold text-white rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                            isSaved
                                ? 'bg-green-500 hover:bg-green-600 focus:ring-green-500'
                                : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-600'
                        }`}
                    >
                        {isSaved ? <CheckIcon /> : <SaveIcon />}
                        {isSaved ? 'Default Saved!' : 'Save as Default'}
                    </button>
                    <button
                        onClick={onReset}
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-2 font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
                    >
                        <ResetIcon />
                        Reset to Original
                    </button>
                </div>

            </div>
        </div>
    );
};