
import { useDropzone } from "react-dropzone";
import Input from "../form/input/InputField";
import TextArea from "../form/input/TextArea";
import Label from "../form/Label";
import { CloudCheck, CloudUpload, X } from "lucide-react";
import { AddLocation } from "../../interfaces/location";
import { locationApi } from "../../api/locationApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import DatePicker from "../form/date-picker";
import { useSelectOptions } from "../../hooks/useSelectOptions";
import { helper } from "../../helpers/utils";
import Select from "react-select";
import CreatableSelect from "react-select/creatable";
import { useEffect, useState, useRef } from "react";
import { LocationOptions } from "../../interfaces/location";
import LocationModal from "./LocationModal";


export default function AddLocationForm() {

    const navigate = useNavigate();
    const dateRef = useRef<any>(null);
    const [showMap, setShowMap] = useState(false);

    const [form, setForm] = useState<AddLocation>({
        location_name: "",
        photo: null,
        city: "",
        latitude: "",
        longitude: "",
        description: "",
        date: null,
        location_type: "",
        department_id: "",
    });


    const onDrop = (acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
            const file = acceptedFiles[0];

            // const nameWithoutExtension = file.name.replace(/\.[^/.]+$/, "");
            const fileName = file.name;
            setForm((prev) => ({
                ...prev,
                location_name: fileName,
                photo: file
            }));
        }
    };

    const removeFile = () => {
        setForm((prev) => ({
            ...prev,
            location_name: "",
            photo: null,
        }));
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        multiple: false,
        accept: {
            "image/jpeg": [],
            "image/png": [],
            "image/webp": [],
            "image/gif": [],
            "image/svg+xml": [],
            "image/bmp": [],
            "image/tiff": [],
            "image/x-icon": [],
            "image/avif": [],
        },
    });

    {/* Select Options */ }
    const { options: departmentOptions } = useSelectOptions(
        helper.fetchDepartments,
        "department_name"
    );

    const [locationOptions, setLocationOptions] = useState<LocationOptions | null>(null);

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const options = await locationApi.getOptions();
                setLocationOptions(options);
            } catch (error) {
                console.error("Failed to fetch location options", error);
            }
        };
        fetchOptions();
    }, []);

    const locationTypeOptions = locationOptions?.location_types.map(type => ({
        value: type,
        label: type
    })) || [];


    const handleChange = (field: string, value: string) => {
        setForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = async () => {
        // if (!form.location_name) {
        //     alert("Please enter location name!");
        //     return;
        // }

        try {
            const data = await locationApi.create(form)
            console.log(data);
            toast.success(data?.message || "Created successfully!");
            navigate('/locations/');
        } catch (error: any) {
            console.log(error);
            toast.error(error?.message || "Falied to create location!");
        }
    };

    return (
        <>
            <div className="grid md:grid-cols-3 gap-6 grid-cols-1">
                {/* Dropzone */}
                <div className="md:col-span-4 transition border border-gray-300 border-dashed cursor-pointer dark:hover:border-brand-500 dark:border-gray-700 rounded-xl hover:border-brand-500">
                    <form
                        {...getRootProps()}
                        className={`relative rounded-xl border-dashed p-7 lg:p-10
          ${isDragActive
                                ? "border-brand-500 bg-gray-100 dark:bg-gray-800"
                                : "border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-900"
                            }`}
                    >
                        {form.photo && (
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation(); // prevents opening file picker
                                    removeFile();
                                }}
                                className="absolute top-3 right-3 p-1 rounded-full bg-white shadow hover:bg-red-100 text-red-500"
                            >
                                <X size={18} />
                            </button>
                        )}
                        <input {...getInputProps()} />

                        <div className="flex flex-col items-center">
                            {/* Icon Container */}
                            <div className="mb-[22px] flex justify-center">
                                <div className="flex h-[136px] w-[136px] items-center justify-center rounded-full bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-400">
                                    {!form.photo ? (
                                        // ☁️ Upload icon (no file)
                                        <CloudUpload size={100} className="text-blue-500" />
                                    ) : (
                                        // ☁️ Normal cloud (uploaded)
                                        <CloudCheck size={100} className="text-blue-500" />
                                    )}
                                </div>
                            </div>
                            <h4 className="mb-3 font-semibold text-gray-800 text-theme-xl dark:text-white/90">
                                {!form.photo ? (isDragActive ? "Drop Files Here" : "Drag & Drop Files Here") : ""}
                            </h4>

                            <span className="text-center mb-5 block text-sm text-gray-700 dark:text-gray-400">
                                {!form.photo
                                    ? "Drag and Drop to upload your location file"
                                    : "File uploaded successfully"
                                }
                            </span>

                            <span className="font-medium underline text-theme-sm text-brand-500">
                                Browse File
                            </span>
                        </div>
                    </form>
                </div>
                {/* location Name */}
                <div className="md:col-span-4">
                    <Label htmlFor="location_name">location Name: </Label>
                    <Input
                        name="location_name"
                        id="location_name"
                        value={form.location_name}
                        onChange={(e) => setForm({ ...form, location_name: e.target.value })}
                        disabled
                    />
                </div>
                <div className="md:col-span-1">
                    <Label htmlFor="city">City: </Label>
                    <Input
                        name="city"
                        id="city"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                    />
                </div>
                <div className="md:col-span-1">
                    <Label htmlFor="latitude">Latitude: </Label>
                    <Input
                        name="latitude"
                        id="latitude"
                        value={form.latitude}
                        onChange={(e) => setForm({ ...form, latitude: e.target.value })}
                        readOnly
                    />
                </div>
                <div className="md:col-span-1">
                    <Label htmlFor="longitude">Longitude: </Label>
                    <Input
                        name="longitude"
                        id="longitude"
                        value={form.longitude}
                        onChange={(e) => setForm({ ...form, longitude: e.target.value })}
                        readOnly
                    />
                </div>
                <div className="md:col-span-1 flex items-end">
                    <button
                        type="button"
                        onClick={() => setShowMap(true)}
                        className="h-11 px-4 py-2 bg-blue-100 text-blue-600 text-sm font-medium rounded-md hover:bg-blue-200 transition-colors w-full"
                    >
                        Select Location on Map
                    </button>
                </div>
                <div>
                    <Label>Location Photo Type : </Label>
                    <CreatableSelect
                        isClearable
                        options={locationTypeOptions}
                        value={locationTypeOptions.find(o => o.value === form.location_type) || (form.location_type ? { value: form.location_type, label: form.location_type } : null)}
                        onChange={(option) => {
                            handleChange("location_type", option?.value || "");
                        }}
                        placeholder={locationTypeOptions.length === 0 ? "No data available" : "Select or type..."}
                        formatCreateLabel={(inputValue) => `Create "${inputValue}"`}
                    />
                </div>
                <div>
                    <Label>Department : </Label>
                    <Select
                        options={departmentOptions}
                        value={departmentOptions.find(o => o.value === form.department_id)}
                        onChange={(option) => {
                            handleChange("department_id", option?.value || "")
                        }}
                        isSearchable
                        isClearable
                    />
                </div>
                <div className="relative">
                    <Label htmlFor="date">Date: </Label>
                    {/* Clear icon */}
                    {form.date && (
                        <button
                            type="button"
                            onClick={() => {
                                dateRef.current?.clear();
                                setForm((prev) => ({
                                    ...prev,
                                    date: null,
                                }))
                            }}
                            className="absolute right-10 top-1/2 z-10 translate-y-1 text-gray-400 hover:text-gray-600"
                        >
                            <X size={16} />
                        </button>
                    )}
                    <DatePicker
                        ref={dateRef}
                        id="date"
                        placeholder="Select a date"
                        onChange={(dates, _) => {
                            setForm((prev) => ({
                                ...prev,
                                date: dates[0],
                            }));
                        }}
                    />
                </div>
                {/* Description */}
                <div className="md:col-span-4">
                    <Label htmlFor="staffAddress">Description : </Label>
                    <TextArea rows={6}
                        value={form.description}
                        onChange={(value) => setForm({ ...form, description: value })}
                    ></TextArea>
                </div>
                <div className="md:col-span-3 flex">
                    <button
                        onClick={handleSubmit}
                        className="
      flex items-center gap-2 
      px-4 py-2 
      bg-gradient-to-r from-blue-500 to-blue-600 
      text-white text-sm font-medium 
      rounded-md 
      shadow-sm 
      hover:from-blue-600 hover:to-blue-700 
      transition-all duration-200 
      transform hover:-translate-y-0.5 active:scale-95 
      focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1
    "
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 4v16m8-8H4"
                            />
                        </svg>
                        Create location
                    </button>
                </div>
            </div>
            {showMap && (
                <LocationModal
                    onClose={() => setShowMap(false)}
                    onSelect={(position) => {
                        setForm(prev => ({
                            ...prev,
                            latitude: position.lat,   // string
                            longitude: position.lng   // string
                        }));
                    }}
                />
            )}
        </>
    );
}