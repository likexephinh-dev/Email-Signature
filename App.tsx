import React, { useState, useRef, useCallback, useEffect } from 'react';
import { SignatureForm } from './components/SignatureForm';
import { SignaturePreview } from './components/SignaturePreview';
import { type SignatureData } from './types';
import { CopyIcon, CheckIcon } from './components/icons';

const defaultSignatureData: SignatureData = {
    name: 'Lê Quốc Thắng',
    position: 'Chuyên viên',
    title: 'Administration Department',
    phone: '08888 77 586',
    phone2: '09090 99 888',
    email: 'thanglq@qtsc.com.vn',
    address: 'QTSC Building 1, QTSC, Trung My Tay Ward, Ho Chi Minh City, Vietnam',
    imageUrl: 'https://i.imgur.com/v169Ucw.png',
    companyPhone: '(84-28) 3715 8888',
    website: 'www.qtsc.com.vn',
    facebook: '',
    youtube: '',
    twitter: '',
    linkedin: '',
    disclaimer: 'This message is intended only for the named recipients. If you are not the intended recipient, any disclosure, copying, distribution or action taken in reliance on the contents of this information, is strictly prohibited.',
    // Default Icon URLs
    mobileIcon: 'https://i.imgur.com/zY3y5w0.png',
    mobileIcon2: 'https://i.imgur.com/zY3y5w0.png',
    emailIcon: 'https://i.imgur.com/1mH7mF3.png',
    addressIcon: 'https://i.imgur.com/OqT9oY2.png',
    companyPhoneIcon: 'https://i.imgur.com/o2gODbY.png',
    companyWebsiteIcon: 'https://i.imgur.com/4g3v2aT.png',
    facebookIcon: 'https://i.imgur.com/tX3gf0k.png',
    youtubeIcon: 'https://i.imgur.com/f22v9SC.png',
    twitterIcon: 'https://i.imgur.com/cIe3k2H.png',
    linkedinIcon: 'https://i.imgur.com/h5g5oJ8.png',
};

const getInitialState = (): SignatureData => {
    try {
        // Prioritize the last working session
        const savedData = localStorage.getItem('emailSignatureData');
        if (savedData) {
            return { ...defaultSignatureData, ...JSON.parse(savedData) };
        }
        // If no session, load user's custom default
        const userDefaultData = localStorage.getItem('userDefaultSignatureData');
        if (userDefaultData) {
            return { ...defaultSignatureData, ...JSON.parse(userDefaultData) };
        }
    } catch (error) {
        console.error("Failed to load data from localStorage", error);
    }
    // Fallback to hardcoded default
    return defaultSignatureData;
};


const App: React.FC = () => {
    const [signatureData, setSignatureData] = useState<SignatureData>(getInitialState);
    const [isCopied, setIsCopied] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const previewRef = useRef<HTMLDivElement>(null);

    // Save data to localStorage whenever it changes
    useEffect(() => {
        try {
            localStorage.setItem('emailSignatureData', JSON.stringify(signatureData));
        } catch (error) {
            console.error("Failed to save data to localStorage", error);
        }
    }, [signatureData]);

    const handleUpdate = useCallback((field: keyof SignatureData, value: string) => {
        setSignatureData(prev => ({ ...prev, [field]: value }));
    }, []);

    const handleSaveAsDefault = useCallback(() => {
        try {
            const dataToSave = JSON.stringify(signatureData);
            localStorage.setItem('userDefaultSignatureData', dataToSave);
            setIsSaved(true);
            setTimeout(() => setIsSaved(false), 2000);
        } catch (error) {
            console.error("Failed to save default data to localStorage", error);
            alert("Error: Could not save default settings.");
        }
    }, [signatureData]);
    
    const handleReset = useCallback(() => {
        if (window.confirm("Are you sure you want to reset to the original default signature? This will erase your current and saved default settings.")) {
            localStorage.removeItem('userDefaultSignatureData');
            localStorage.removeItem('emailSignatureData');
            setSignatureData(defaultSignatureData);
        }
    }, []);
    
    const handleCopySignature = useCallback(() => {
        if (previewRef.current) {
            const signatureHtml = previewRef.current.innerHTML;
            const blob = new Blob([signatureHtml], { type: 'text/html' });
            const clipboardItem = new ClipboardItem({ 'text/html': blob });

            navigator.clipboard.write([clipboardItem]).then(() => {
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2000);
            }).catch(err => {
                console.error('Failed to copy HTML: ', err);
                // Fallback for older browsers
                const el = document.createElement('textarea');
                el.value = signatureHtml;
                document.body.appendChild(el);
                el.select();
                document.execCommand('copy');
                document.body.removeChild(el);
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 2000);
            });
        }
    }, []);

    return (
        <div className="min-h-screen font-sans text-slate-800">
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Email Signature Generator</h1>
                    <p className="text-slate-500 mt-1">Create your professional email signature in seconds.</p>
                </div>
            </header>

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    
                    <div className="lg:col-span-2">
                        <SignatureForm 
                            data={signatureData}
                            onUpdate={handleUpdate}
                            onSaveAsDefault={handleSaveAsDefault}
                            onReset={handleReset}
                            isSaved={isSaved}
                        />
                    </div>

                    <div className="lg:col-span-3">
                        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                            <h2 className="text-xl font-semibold mb-4 text-slate-800">Live Preview</h2>
                             <div className="bg-slate-100 p-4 rounded-lg overflow-x-auto">
                                <SignaturePreview data={signatureData} ref={previewRef} />
                            </div>
                            <div className="mt-6 text-center">
                                <button
                                    onClick={handleCopySignature}
                                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                                        isCopied
                                            ? 'bg-green-500 hover:bg-green-600 focus:ring-green-500'
                                            : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-600'
                                    }`}
                                >
                                    {isCopied ? <CheckIcon /> : <CopyIcon />}
                                    {isCopied ? 'Copied to Clipboard!' : 'Copy Signature'}
                                </button>
                                <p className="text-sm text-slate-500 mt-3">
                                    Click the button and paste (Ctrl+V or Cmd+V) into your email client's signature settings.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
             <footer className="text-center py-6 text-slate-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Email Signature Generator. Built with React & Tailwind CSS.</p>
            </footer>
        </div>
    );
};

export default App;