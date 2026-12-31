// 1. Imports
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

// 2. Validation schema
const registerSchema = z.object({
  fullName: z.string().min(2, 'Name must contain at least 2 characters'),
  email: z.email('Enter a valid email address'),
  password: z.string().min(8, 'Password must contain at least 8 characters'),
})

type RegisterFormData = z.infer<typeof registerSchema>

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })
  
  const onSubmit = (data: RegisterFormData) => {
  console.log('Registration Data:', data)
}

  return (
  <div className="max-w-md mx-auto mt-10 p-6">
    <h1 className="text-2xl font-bold mb-6">
      Skillova AI Registration
    </h1>

    <form onSubmit={handleSubmit(onSubmit)}>

      {/* Full Name */}
      <div className="mb-4">
        <label>Full Name</label>
        <input
          type="text"
          {...register('fullName')}
          className="border p-2 w-full rounded"
        />
        <p className="text-red-500 text-sm">
          {errors.fullName?.message}
        </p>
      </div>

      {/* Email */}
      <div className="mb-4">
        <label>Email</label>
        <input
          type="email"
          {...register('email')}
          className="border p-2 w-full rounded"
        />
        <p className="text-red-500 text-sm">
          {errors.email?.message}
        </p>
      </div>

      {/* Password */}
      <div className="mb-4">
        <label>Password</label>
        <input
          type="password"
          {...register('password')}
          className="border p-2 w-full rounded"
        />
        <p className="text-red-500 text-sm">
          {errors.password?.message}
        </p>
      </div>

      <button
        type="submit"
        className="bg-purple text-white p-2 w-full rounded"
      >
        Register
      </button>

    </form>
  </div>
)
}

export default Register