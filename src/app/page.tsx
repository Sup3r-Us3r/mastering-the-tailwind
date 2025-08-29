import { Button } from '@/components/button';
import { FileInput } from '@/components/form/file-input';
import { Select } from '@/components/form/select';
import { SelectItem } from '@/components/form/select/components/select-item';
import { Textarea } from '@/components/form/textarea';
import { Input } from '@/components/input';
import { SettingsTabs } from '@/components/settings-tabs';
import { Bold, Italic, Link, List, ListOrdered, Mail } from 'lucide-react';

const Home = () => {
  return (
    <>
      <h1 className="text-3xl font-medium text-zinc-900">Settings</h1>

      <SettingsTabs />

      <div className="flex flex-col mt-6">
        <div className="flex justify-between border-b border-zinc-200 pb-5">
          <div className="space-y-1">
            <h2 className="text-lg font-medium text-zinc-900">Personal info</h2>
            <span className="text-sm text-zinc-500">
              Update your photo and personal details here.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="submit" form="settings" variant="primary">
              Save
            </Button>
          </div>
        </div>

        <form
          id="settings"
          action=""
          className="flex flex-col w-full mt-6 gap-5"
        >
          <div className="grid gap-3 grid-cols-(--grid-form)">
            <label
              htmlFor="firstName"
              className="text-sm font-medium text-zinc-700"
            >
              Name
            </label>
            <div className="grid gap-6 grid-cols-2">
              <Input.Root>
                <Input.Control id="firstName" defaultValue="Mayderson" />
              </Input.Root>
              <Input.Root>
                <Input.Control defaultValue="Mello" />
              </Input.Root>
            </div>
          </div>

          <div className="h-px bg-zinc-200" />

          <div className="grid gap-3 grid-cols-(--grid-form)">
            <label
              htmlFor="email"
              className="text-sm font-medium text-zinc-700"
            >
              Email address
            </label>
            <Input.Root>
              <Input.Prefix>
                <Mail className="w-5 h-5 text-zinc-500" />
              </Input.Prefix>
              <Input.Control
                id="email"
                defaultValue="maydersonmello@gmail.com"
              />
            </Input.Root>
          </div>

          <div className="h-px bg-zinc-200" />

          <div className="grid gap-3 grid-cols-(--grid-form)">
            <label
              htmlFor="photo"
              className="text-sm font-medium text-zinc-700"
            >
              Your photo
              <span className="block text-sm font-normal text-zinc-500">
                This will be displayed on your profile.
              </span>
            </label>

            <FileInput.Root className="flex items-start gap-5">
              <FileInput.ImagePreview />
              <FileInput.Trigger />
              <FileInput.Control />
            </FileInput.Root>
          </div>

          <div className="h-px bg-zinc-200" />

          <div className="grid gap-3 grid-cols-(--grid-form)">
            <label htmlFor="role" className="text-sm font-medium text-zinc-700">
              Role
            </label>
            <Input.Root>
              <Input.Control id="role" defaultValue="Developer" />
            </Input.Root>
          </div>

          <div className="h-px bg-zinc-200" />

          <div className="grid gap-3 grid-cols-(--grid-form)">
            <label
              htmlFor="country"
              className="text-sm font-medium text-zinc-700"
            >
              Country
            </label>
            <Select placeholder="Select a country">
              <SelectItem text="Brazil" value="brazil" />
              <SelectItem text="United States" value="us" />
              <SelectItem text="Canada" value="canada" />
            </Select>
          </div>

          <div className="h-px bg-zinc-200" />

          <div className="grid gap-3 grid-cols-(--grid-form)">
            <label
              htmlFor="timezone"
              className="text-sm font-medium text-zinc-700"
            >
              Timezone
            </label>
            <Select placeholder="Select a timezone">
              <SelectItem
                text="Pacific Standard Time (UTC-08:00)"
                value="pst"
              />
              <SelectItem
                text="Central Standard Time (UTC-06:00)"
                value="cst"
              />
              <SelectItem
                text="Eastern Standard Time (UTC-05:00)"
                value="est"
              />
            </Select>
          </div>

          <div className="h-px bg-zinc-200" />

          <div className="grid gap-3 grid-cols-(--grid-form)">
            <label htmlFor="bio" className="text-sm font-medium text-zinc-700">
              Bio
              <span className="block text-sm font-normal text-zinc-500">
                Write a short introduction.
              </span>
            </label>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <Select placeholder="" defaultValue="normal">
                  <SelectItem text="Normal text" value="normal" />
                  <SelectItem text="Markdown" value="markdown" />
                </Select>

                <div className="flex items-center gap-1">
                  <button
                    className="p-2 rounded-md hover:bg-zinc-50"
                    type="button"
                  >
                    <Bold
                      className="w-4 h-4 text-zinc-500 hover:text-zinc-700"
                      strokeWidth={3}
                    />
                  </button>
                  <button
                    className="p-2 rounded-md hover:bg-zinc-50"
                    type="button"
                  >
                    <Italic
                      className="w-4 h-4 text-zinc-500 hover:text-zinc-700"
                      strokeWidth={3}
                    />
                  </button>
                  <button
                    className="p-2 rounded-md hover:bg-zinc-50"
                    type="button"
                  >
                    <Link
                      className="w-4 h-4 text-zinc-500 hover:text-zinc-700"
                      strokeWidth={3}
                    />
                  </button>
                  <button
                    className="p-2 rounded-md hover:bg-zinc-50"
                    type="button"
                  >
                    <List
                      className="w-4 h-4 text-zinc-500 hover:text-zinc-700"
                      strokeWidth={3}
                    />
                  </button>
                  <button
                    className="p-2 rounded-md hover:bg-zinc-50"
                    type="button"
                  >
                    <ListOrdered
                      className="w-4 h-4 text-zinc-500 hover:text-zinc-700"
                      strokeWidth={3}
                    />
                  </button>
                </div>
              </div>

              <Textarea
                id="bio"
                defaultValue="I'm a software engineer specializing in Front-end development."
              />
            </div>
          </div>

          <div className="h-px bg-zinc-200" />

          <div className="grid gap-3 grid-cols-(--grid-form)">
            <label
              htmlFor="portfolio"
              className="text-sm font-medium text-zinc-700"
            >
              Portfolio projects
              <span className="block text-sm font-normal text-zinc-500">
                Share a few snippets of your work.
              </span>
            </label>

            <FileInput.Root>
              <FileInput.Trigger />
              <FileInput.FileList />
              <FileInput.Control multiple />
            </FileInput.Root>
          </div>

          <div className="flex items-center justify-end gap-2 pt-5">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="submit" form="settings" variant="primary">
              Save
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Home;
