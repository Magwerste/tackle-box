import { useNavigate } from 'react-router'
import CatchForm from '../components/CatchForm'
import PageHeader from '../components/PageHeader'
import { addCatch } from '../db/catches'

export default function CatchNewPage() {
  const navigate = useNavigate()

  return (
    <>
      <PageHeader title="Log a catch" />
      <CatchForm
        submitLabel="Save catch"
        onSave={async (values) => {
          await addCatch(values)
          navigate('/')
        }}
      />
    </>
  )
}
