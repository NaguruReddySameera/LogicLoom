import React, { useState, useEffect } from "react";
import { base44 } from "@/api/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Settings, Camera, Save, CheckCircle2, Github, Linkedin, Globe } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import GlassCard from "../components/shared/GlassCard";
import LoadingSpinner from "../components/shared/LoadingSpinner";

export default function SettingsPage() {
  const [user, setUser] = useState(null);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    github_link: "",
    linkedin_link: "",
    website_link: "",
    profile_photo: "",
  });
  const queryClient = useQueryClient();

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: progress, isLoading } = useQuery({
    queryKey: ["settingsProgress", user?.email],
    queryFn: () => base44.entities.UserProgress.filter({ user_email: user.email }),
    enabled: !!user?.email,
  });

  useEffect(() => {
    if (progress?.[0]) {
      setForm({
        github_link: progress[0].github_link || "",
        linkedin_link: progress[0].linkedin_link || "",
        website_link: progress[0].website_link || "",
        profile_photo: progress[0].profile_photo || "",
      });
    }
  }, [progress]);

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setForm((prev) => ({ ...prev, profile_photo: file_url }));
  };

  const handleSave = async () => {
    if (progress?.[0]) {
      await base44.entities.UserProgress.update(progress[0].id, form);
    } else {
      await base44.entities.UserProgress.create({ user_email: user.email, ...form });
    }
    queryClient.invalidateQueries({ queryKey: ["settingsProgress"] });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!user) return <LoadingSpinner />;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <Settings className="w-8 h-8 text-slate-500" /> Settings
        </h1>
        <p className="text-slate-500 mt-1">Customize your profile</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 p-3 bg-green-50 rounded-xl border border-green-200 text-green-700 text-sm">
          <CheckCircle2 className="w-5 h-5" />
          Profile updated successfully!
        </div>
      )}

      <GlassCard className="space-y-6">
        {/* Photo */}
        <div>
          <Label className="text-sm font-medium text-slate-700 mb-2 block">Profile Photo</Label>
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center overflow-hidden">
                {form.profile_photo ? (
                  <img src={form.profile_photo} alt="" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-3xl font-bold text-white">{user.full_name?.[0] || "?"}</span>
                )}
              </div>
              <label className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center cursor-pointer hover:bg-slate-50 shadow-sm">
                <Camera className="w-3 h-3 text-slate-500" />
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-700">{user.full_name}</p>
              <p className="text-xs text-slate-400">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
              <Github className="w-4 h-4" /> GitHub Link
            </Label>
            <Input
              placeholder="https://github.com/username"
              value={form.github_link}
              onChange={(e) => setForm({ ...form, github_link: e.target.value })}
              className="bg-white/50"
            />
          </div>
          <div>
            <Label className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
              <Linkedin className="w-4 h-4" /> LinkedIn Link
            </Label>
            <Input
              placeholder="https://linkedin.com/in/username"
              value={form.linkedin_link}
              onChange={(e) => setForm({ ...form, linkedin_link: e.target.value })}
              className="bg-white/50"
            />
          </div>
          <div>
            <Label className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
              <Globe className="w-4 h-4" /> Website Link
            </Label>
            <Input
              placeholder="https://yourwebsite.com"
              value={form.website_link}
              onChange={(e) => setForm({ ...form, website_link: e.target.value })}
              className="bg-white/50"
            />
          </div>
        </div>

        <Button onClick={handleSave} className="w-full bg-blue-600 hover:bg-blue-700 h-11">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </GlassCard>
    </div>
  );
}