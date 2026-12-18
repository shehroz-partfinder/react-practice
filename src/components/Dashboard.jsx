const Dashboard = () => {
  return (
    <>
      <section className="px-20 pt-10">
        <h1 className="text-5xl font-semibold">Welcome <span>{localStorage.getItem('name')}</span></h1>
      </section>
    </>
  )
}

export default Dashboard;
