import MainLayout from "../layouts/MainLayout";

export default function Profile() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-md dark:bg-gray-800">

        <div className="flex flex-col items-center">

          <img
            src="https://i.pravatar.cc/200?img=15"
            alt="Profile"
            className="mb-5 h-32 w-32 rounded-full"
          />

          <h2 className="text-3xl font-bold dark:text-white">
            John Smith
          </h2>

          <p className="text-gray-500">
            Frontend Developer
          </p>

        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">

          <div>
            <label className="text-gray-500">
              Email
            </label>

            <p className="font-medium dark:text-white">
              john.smith@company.com
            </p>
          </div>

          <div>
            <label className="text-gray-500">
              Department
            </label>

            <p className="font-medium dark:text-white">
              Engineering
            </p>
          </div>

          <div>
            <label className="text-gray-500">
              Experience
            </label>

            <p className="font-medium dark:text-white">
              3 Years
            </p>
          </div>

          <div>
            <label className="text-gray-500">
              Location
            </label>

            <p className="font-medium dark:text-white">
              Bangalore
            </p>
          </div>

        </div>
      </div>
    </MainLayout>
  );
}