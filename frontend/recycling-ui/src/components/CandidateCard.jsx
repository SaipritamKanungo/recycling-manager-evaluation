import { Card, Text, Button } from '@mantine/core';

export default function CandidateCard({ candidate }) {
    return (
        <Card shadow="sm" padding="lg" mb="md">
            <Text fw={500}>{candidate.name}</Text>
            <Text size="sm">Total Score: {candidate.total}</Text>
            
            <Button
                mt="sm"
                onClick={() => alert('Candidate profile shared with HR team')}>
                    Share Candidate 
                
                </Button>
        </Card>
    );
}