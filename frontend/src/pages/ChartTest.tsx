import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { skill: 'Python', score: 85 },
  { skill: 'Java', score: 60 },
  { skill: 'SQL', score: 75 },
  { skill: 'ML', score: 40 },
]

function ChartTest() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-purple mb-6">
        Skill Assessment Results
      </h1>

      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="skill" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="score" fill="#500071" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ChartTest