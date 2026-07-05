import MainLayout from "../layouts/MainLayout";

export default function Profile() {
  return (
    <MainLayout>
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">
        <img
          src="https://i.pravatar.cc/150?img=1"
          alt="Profile"
          className="mx-auto h-32 w-32 rounded-full"
        />

        <h2 className="mt-5 text-center text-3xl font-bold">
          John Smith
        </h2>

        <p className="text-center text-gray-500">
          Frontend Developer
        </p>

        <div className="mt-8 space-y-3">
          <p>Email : john@company.com</p>
          <p>Department : Engineering</p>
          <p>Experience : 3 Years</p>
          <p>Location : Bangalore</p>
        </div>
      </div>
    </MainLayout>
  );
}