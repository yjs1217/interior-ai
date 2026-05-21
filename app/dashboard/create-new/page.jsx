"use client"
import React, { useState, useContext } from 'react'
import ImageSelection from './_components/ImageSelection'
import RoomType from './_components/RoomType'
import DesignType from './_components/DesignType'
import AdditionalReq from './_components/AdditionalReq'
import axios from 'axios';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../../../config/firebaseConfig';
import { useUser } from '@clerk/nextjs';
import CustomLoading from './_components/CustomLoading';
import AiOutputDialog from './_components/AiOutputDialog';
import { db } from '../../../config/db';
import { Users } from '../../../config/schema';
import { UserDetailContext } from '../../_context/UserDetailContext';
import { eq } from 'drizzle-orm';

function CreateNew() {

    const { user } = useUser();
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(false);
    const [aiOutputImage, setAiOutputImage] = useState();
    const [openOutputDialog, setOpenOutputDialog] = useState(false);
    const [orgImage, setOrgImage] = useState();
    const { userDetail, setUserDetail } = useContext(UserDetailContext);

    const onHandleInputChange = (value, fieldName) => {
        setFormData(prevData => ({
            ...prevData,
            [fieldName]: value
        }));
    }

    const saveRawImageToFirebase = async () => {
        const fileName = `${Date.now()}_raw.png`;
        const imageRef = ref(storage, `interior-ai/${fileName}`);

        await uploadBytes(imageRef, formData.image);
        console.log('File Uploaded...');

        const downloadUrl = await getDownloadURL(imageRef);
        console.log(downloadUrl);
        setOrgImage(downloadUrl);
        return downloadUrl;
    }

    const updateUserCredits = async () => {
        const result = await db.update(Users).set({
            credits: userDetail?.credits - 1
        })
        .where(eq(Users.email, userDetail?.email))
        .returning({ id: Users.id });

        if (result) {
            setUserDetail(prev => ({
                ...prev,
                credits: userDetail?.credits - 1
            }));
            return result[0].id;
        }
    }

    const generateAiImage = async () => {
        if (!formData?.image || !formData?.roomType || !formData?.designType) {
            alert("Please select all required fields (Image, Room Type, and Design Type)");
            return;
        }

        setLoading(true);
        try {
            const rawImageUrl = await saveRawImageToFirebase();

            const result = await axios.post('/api/interior-ai', {
                imageUrl: rawImageUrl,
                roomType: formData?.roomType,
                designType: formData?.designType,
                additionalReq: formData?.additionalReq,
                userEmail: user?.primaryEmailAddress?.emailAddress
            });
            setAiOutputImage(result.data.result);
            await updateUserCredits();
            setOpenOutputDialog(true);
            console.log("result", result.data);
        } catch (error) {
            console.error("Error generating image:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={{ padding: '40px 80px' }}>
            <h2 style={{
                color: 'purple',
                fontWeight: 'bold',
                fontSize: '2.5rem',
                textAlign: 'center'
            }}>
                Create AI Interior 2021700053 윤주상
            </h2>
            {loading ? (
                <CustomLoading />
            ) : (
                <div className="grid grid-cols-2 gap-8 p-6">
                    <div>
                        <ImageSelection
                            selectedFile={(value) =>
                                onHandleInputChange(value, 'image')}
                        />
                    </div>
                    <div>
                        <RoomType
                            selectedRoomType={(value) =>
                                onHandleInputChange(value, 'roomType')}
                        />
                        <DesignType
                            selectedDesignType={(value) =>
                                onHandleInputChange(value, 'designType')}
                        />
                        <AdditionalReq
                            additionalReqInput={(value) =>
                                onHandleInputChange(value, 'additionalReq')}
                        />
                        <button onClick={generateAiImage} className="btn btn-primary w-full mt-4">Generate</button>
                        <p className="text-gray-500">Each generation costs one credit</p>
                    </div>
                </div>
            )}
            <AiOutputDialog
                openDialog={openOutputDialog}
                setOpenDialog={setOpenOutputDialog}
                orgImage={orgImage}
                aiImage={aiOutputImage}
            />
        </div>
    )
}

export default CreateNew
