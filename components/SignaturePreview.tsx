import React, { forwardRef } from 'react';
import { type SignatureData } from '../types';

interface SignaturePreviewProps {
    data: SignatureData;
}

export const SignaturePreview = forwardRef<HTMLDivElement, SignaturePreviewProps>(({ data }, ref) => {
    const { 
        name, position, title, phone, phone2, email, address, imageUrl,
        companyPhone, website, facebook, youtube, twitter, linkedin, disclaimer,
        mobileIcon, mobileIcon2, emailIcon, addressIcon, companyPhoneIcon, companyWebsiteIcon,
        facebookIcon, youtubeIcon, twitterIcon, linkedinIcon
    } = data;
    const websiteUrl = website && !website.startsWith('http') ? `https://${website}` : website;
    
    const socialLinks = [
        { url: facebook, iconUrl: facebookIcon },
        { url: youtube, iconUrl: youtubeIcon },
        { url: twitter, iconUrl: twitterIcon },
        { url: linkedin, iconUrl: linkedinIcon },
    ].filter(link => link.url && link.url.trim() !== '');


    return (
        <div ref={ref}>
            <table cellPadding="0" cellSpacing="0" style={{ fontFamily: 'Arial, sans-serif', color: '#000000', borderCollapse: 'collapse' }}>
                <tbody>
                    {/* --- PERSONAL INFO --- */}
                    <tr>
                        <td style={{ paddingBottom: '10px' }}>
                            <p style={{ margin: 0, fontWeight: 'bold', fontSize: '13pt', color: '#000000' }}>{name || 'Your Name'}</p>
                            {(position || title) && (
                                <p style={{ margin: '2px 0 0 0', fontSize: '12pt', color: '#444444' }}>
                                    {position && <span style={{ fontWeight: 'bold' }}>{position}</span>}
                                    {position && title && ', '}
                                    {title}
                                </p>
                            )}
                            
                            <table cellPadding="0" cellSpacing="0" style={{ borderCollapse: 'collapse', marginTop: '10px' }}>
                                <tbody>
                                    {(phone || phone2 || email) && (
                                        <tr style={{ fontSize: '12pt' }}>
                                            <td colSpan={2} style={{ paddingBottom: '4px' }}>
                                                <table cellPadding="0" cellSpacing="0" style={{ borderCollapse: 'collapse' }}>
                                                    <tbody>
                                                        <tr>
                                                            {phone && (
                                                                <>
                                                                    <td style={{ verticalAlign: 'middle', padding: '2px 8px 2px 0' }}><img src={mobileIcon} alt="Mobile" width="18" height="18" style={{ border: '0', verticalAlign: 'middle' }} /></td>
                                                                    <td style={{ verticalAlign: 'middle', color: '#000000' }}>{phone}</td>
                                                                </>
                                                            )}
                                                            {phone && phone2 && (
                                                                <td style={{ verticalAlign: 'middle', padding: '0 10px', color: '#cccccc' }}>|</td>
                                                            )}
                                                            {phone2 && (
                                                                <>
                                                                    <td style={{ verticalAlign: 'middle', padding: '2px 8px 2px 0' }}><img src={mobileIcon2} alt="Mobile" width="18" height="18" style={{ border: '0', verticalAlign: 'middle' }} /></td>
                                                                    <td style={{ verticalAlign: 'middle', color: '#000000' }}>{phone2}</td>
                                                                </>
                                                            )}
                                                            {(phone || phone2) && email && (
                                                                <td style={{ verticalAlign: 'middle', padding: '0 10px', color: '#cccccc' }}>|</td>
                                                            )}
                                                            {email && (
                                                                <>
                                                                    <td style={{ verticalAlign: 'middle', padding: '2px 8px 2px 0' }}><img src={emailIcon} alt="Email" width="18" height="18" style={{ border: '0', verticalAlign: 'middle' }} /></td>
                                                                    <td style={{ verticalAlign: 'middle' }}>
                                                                        <a href={`mailto:${email}`} style={{ color: '#00529B', textDecoration: 'none' }}>{email}</a>
                                                                    </td>
                                                                </>
                                                            )}
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </td>
                                        </tr>
                                    )}
                                    {address && (
                                        <tr style={{ fontSize: '12pt' }}>
                                            <td style={{ verticalAlign: 'middle', padding: '2px 8px 2px 0' }}><img src={addressIcon} alt="Address" width="18" height="18" style={{ border: '0', verticalAlign: 'middle' }} /></td>
                                            <td style={{ verticalAlign: 'middle', color: '#000000' }}>{address}</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </td>
                    </tr>
                    {/* --- SEPARATOR --- */}
                    <tr>
                        <td style={{ paddingTop: '5px', paddingBottom: '10px' }}>
                            <div style={{ borderBottom: '1px solid #EA580C', width: '100%', minWidth: '400px', fontSize: '1px', lineHeight: '1px' }}>&nbsp;</div>
                        </td>
                    </tr>
                    {/* --- COMPANY INFO --- */}
                    <tr>
                        <td>
                            <table cellPadding="0" cellSpacing="0" style={{ borderCollapse: 'collapse', width: '100%' }}>
                                <tbody>
                                    <tr style={{ fontSize: '12pt' }}>
                                        {/* Logo */}
                                        {imageUrl && (
                                            <td style={{ verticalAlign: 'top', width: '140px', paddingRight: '15px' }}>
                                                <img src={imageUrl} alt="Company Logo" width="130" style={{ maxWidth: '130px', border: '0' }} />
                                            </td>
                                        )}
                                        {/* Contact, Socials, Disclaimer */}
                                        <td style={{ verticalAlign: 'top' }}>
                                            <table cellPadding="0" cellSpacing="0" style={{ borderCollapse: 'collapse' }}>
                                                <tbody>
                                                    <tr>
                                                        {companyPhone && (
                                                            <>
                                                                <td style={{ verticalAlign: 'middle' }}><img src={companyPhoneIcon} alt="Phone" width="28" height="28" style={{ border: '0', verticalAlign: 'middle' }} /></td>
                                                                <td style={{ verticalAlign: 'middle', paddingLeft: '8px', paddingRight: '15px', fontSize: '10pt' }}>{companyPhone}</td>
                                                            </>
                                                        )}
                                                        {website && (
                                                            <>
                                                                <td style={{ verticalAlign: 'middle' }}><img src={companyWebsiteIcon} alt="Website" width="28" height="28" style={{ border: '0', verticalAlign: 'middle' }} /></td>
                                                                <td style={{ verticalAlign: 'middle', paddingLeft: '8px', fontSize: '10pt' }}>
                                                                    <a href={websiteUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#00529B', textDecoration: 'none' }}>{website}</a>
                                                                </td>
                                                            </>
                                                        )}
                                                        {socialLinks.map((link, index) => (
                                                            <td key={index} style={{ verticalAlign: 'middle', paddingLeft: index === 0 && (companyPhone || website) ? '15px' : '5px' }}>
                                                                <a href={link.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                                                    <img src={link.iconUrl} alt="Social Icon" width="28" height="28" style={{ border: '0', verticalAlign: 'middle' }} />
                                                                </a>
                                                            </td>
                                                        ))}
                                                    </tr>
                                                </tbody>
                                            </table>
                                            {disclaimer && (
                                                <p style={{ margin: '10px 0 0 0', fontSize: '7.5pt', color: '#808080', lineHeight: '1.4' }}>
                                                    {disclaimer}
                                                </p>
                                            )}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
});