import { useState } from "react";
import DashboardLayout from "../Layouts/DashboardLaydout";
import { FiCamera } from "react-icons/fi";

function Account() {
  const savedProfile =
    JSON.parse(localStorage.getItem("profile")) || {};

  const [profile, setProfile] = useState({
    username:
      savedProfile.username ||
      localStorage.getItem("user") ||
      "Guest",
    email: savedProfile.email || "",
    bio: savedProfile.bio || "",
    jobTitle: savedProfile.jobTitle || "",
    location: savedProfile.location || "",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    localStorage.setItem(
      "profile",
      JSON.stringify(profile)
    );

    alert("Profile updated!");
  };

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-8">
        Account Settings
      </h1>

      <div className="max-w-full bg-slate-900 border border-slate-800 rounded-2xl p-8">

        {/* Avatar */}
{/* Avatar */}
<div className="flex flex-col items-center mb-8">
  <div
    className="
      w-24
      h-24
      rounded-full
      bg-gradient-to-br
      from-blue-500
      to-purple-600
      flex
      items-center
      justify-center
      text-3xl
      font-bold
    "
  >
    {profile.username.charAt(0).toUpperCase()}
  </div>
  

  {/* Account Summary */}
  <h3 className="text-xl font-semibold mt-4">
    {profile.username}
  </h3>

  <p className="text-slate-400">
    {profile.jobTitle || "No Job Title"}
  </p>

  <p className="text-slate-500 text-sm">
    {profile.location || "No Location"}
  </p>

 <button
  className="
    mt-4
    flex
    items-center
    gap-2
    bg-slate-800
    hover:bg-slate-700
    px-4
    py-2
    rounded-xl
  "
>
  <FiCamera />
  Upload Photo
</button>
</div>

{/* Username */}
<div className="mb-5">
  <label className="block mb-2">
    Username
  </label>

  <input
    type="text"
    name="username"
    value={profile.username}
    onChange={handleChange}
    className="
      w-full
      bg-slate-950
      border
      border-slate-800
      rounded-xl
      p-4
    "
  />
</div>

{/* Email */}
<div className="mb-5">
  <label className="block mb-2">
    Email Address
  </label>

  <input
    type="email"
    name="email"
    value={profile.email}
    onChange={handleChange}
    className="
      w-full
      bg-slate-950
      border
      border-slate-800
      rounded-xl
      p-4
    "
  />
</div>

{/* Bio */}
<div className="mb-5">
  <label className="block mb-2">
    Bio
  </label>

  <textarea
    rows="4"
    name="bio"
    value={profile.bio}
    onChange={handleChange}
    className="
      w-full
      bg-slate-950
      border
      border-slate-800
      rounded-xl
      p-4
    "
  />
</div>

<div className="border-t border-slate-800 my-8"></div>

<h2 className="text-xl font-semibold mb-6">
  Professional Information
</h2>

{/* Job Title */}
<div className="grid md:grid-cols-2 gap-6 mb-8">
  <div>
    <label className="block mb-2">
      Job Title
    </label>

    <input
      type="text"
      name="jobTitle"
      value={profile.jobTitle}
      onChange={handleChange}
      className="
        w-full
        bg-slate-950
        border
        border-slate-800
        rounded-xl
        p-4
      "
    />
  </div>

{/* Location */}
  <div>
    <label className="block mb-2">
      Location
    </label>

    <input
      type="text"
      name="location"
      value={profile.location}
      onChange={handleChange}
      className="
        w-full
        bg-slate-950
        border
        border-slate-800
        rounded-xl
        p-4
      "
    />
  </div>

</div>
        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handleSave}
            className="
              bg-blue-600
              hover:bg-blue-700
              px-6
              py-3
              rounded-xl
            "
          >
            Save Changes
          </button>

          <button
            className="
              border
              border-slate-700
              hover:bg-slate-800
              px-6
              py-3
              rounded-xl
            "
          >
            Change Password
          </button>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default Account;