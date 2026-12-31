import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';


type StatCardProps = {
    label: string
    value: string | number
    //TODO: add optional 'highlight' prop (boolean)
    highlight?: Boolean
}

function StatCard({ label, value, highlight }: StatCardProps) {
    return (
        <Card variant="outlined">
            <CardContent>
                <Typography variant="body2" color="text.secondary">
                    {label}
                </Typography>
                <Typography variant="h4" component="p" color={highlight ? "error" : "text.primary"}>
                    {value}
                </Typography>
            </CardContent>
        </Card>
    )
}

export default StatCard