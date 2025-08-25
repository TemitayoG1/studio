
import React from 'react';
import { getSurveySubmissions } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Users } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
    const { success, data: submissions, error } = await getSurveySubmissions();

    return (
        <div className="min-h-screen w-full bg-background text-foreground p-4 sm:p-6 lg:p-8">
            <header className="mb-8">
                <h1 className="text-4xl font-bold font-headline text-primary flex items-center gap-3">
                    <Users className="h-10 w-10" />
                    Admin Dashboard
                </h1>
                <p className="text-muted-foreground">
                    Viewing all survey submissions from the CarbonEx Profiler.
                </p>
            </header>

            <main>
                <Card>
                    <CardHeader>
                        <CardTitle>Survey Submissions</CardTitle>
                        <CardDescription>
                            A total of <Badge variant="secondary">{submissions?.length ?? 0}</Badge> submissions have been recorded. Sorted by submission time.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {error && <p className="text-destructive">{error}</p>}
                        <ScrollArea className="h-[600px] w-full">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Submitted At</TableHead>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Phone</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead>State</TableHead>
                                        <TableHead>Gender</TableHead>
                                        <TableHead>Age</TableHead>
                                        <TableHead>Household Size</TableHead>
                                        <TableHead>Primary Cook</TableHead>
                                        <TableHead>Cooking Frequency</TableHead>
                                        <TableHead>Current Stove</TableHead>
                                        <TableHead>Stove Reason</TableHead>
                                        <TableHead>Accept Gas Stove</TableHead>
                                        <TableHead>Can Afford Gas Stove</TableHead>
                                        <TableHead>Monthly Fuel Spend</TableHead>
                                        <TableHead>Monthly Income</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {submissions && submissions.map((sub) => (
                                        <TableRow key={sub.id}>
                                            <TableCell>{sub.submittedAt}</TableCell>
                                            <TableCell className="font-medium">{sub.name}</TableCell>
                                            <TableCell>{sub.phoneNumber}</TableCell>
                                            <TableCell>{sub.email}</TableCell>
                                            <TableCell>{`${sub.village}, ${sub.lga}`}</TableCell>
                                            <TableCell>{sub.state}</TableCell>
                                            <TableCell>{sub.gender}</TableCell>
                                            <TableCell>{sub.age}</TableCell>
                                            <TableCell>{sub.householdSize}</TableCell>
                                            <TableCell>{sub.isPrimaryCook}</TableCell>
                                            <TableCell>{sub.cookingFrequency}</TableCell>
                                            <TableCell>{sub.currentStove === 'Other' ? sub.otherStove : sub.currentStove}</TableCell>
                                            <TableCell className="max-w-[200px] truncate">{sub.stoveReason.includes('Other') ? sub.otherReason : sub.stoveReason.join(', ')}</TableCell>
                                            <TableCell>{sub.acceptGasStove}</TableCell>
                                            <TableCell>{sub.canAffordGasStove}</TableCell>
                                            <TableCell>{sub.monthlyFuelSpend}</TableCell>
                                            <TableCell>{sub.monthlyIncome}</TableCell>
                                        </TableRow>
                                    ))}
                                    {(!submissions || submissions.length === 0) && (
                                        <TableRow>
                                            <TableCell colSpan={17} className="h-24 text-center">
                                                No submissions yet.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
