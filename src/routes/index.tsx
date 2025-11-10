import {
	Box,
	Button,
	Card,
	CardActions,
	CardContent,
	Grid,
	Stack,
	Typography,
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import z from "zod";
import { Counter } from "~/components/Counter";

export const Route = createFileRoute("/")({
	validateSearch: z.object({
		count: z.number().optional(),
	}),
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<Stack spacing={6}>
			{/* Hero Section */}
			<Box
				sx={(theme) => ({
					position: "relative",
					overflow: "hidden",
					px: { xs: 2, sm: 3 },
					py: { xs: 5, sm: 8 },
					borderRadius: 3,
					background: `linear-gradient(135deg, #0A2E36 0%, #036D19 85%)`,
					border: "1px solid rgba(133,186,161,0.18)",
					boxShadow: "0 12px 36px rgba(0,0,0,0.35) inset",
					"::after": {
						content: '""',
						position: "absolute",
						inset: 0,
						background:
							"radial-gradient(1200px 400px at 20% -10%, rgba(133,186,161,0.15), transparent 60%)",
						pointerEvents: "none",
					},
				})}
			>
				<Typography
					variant="h2"
					component="h1"
					sx={{
						fontSize: { xs: 28, sm: 36, md: 42 },
						mb: 1,
					}}
				>
					For Her — A Cosy Green Space
				</Typography>
				<Typography color="text.secondary" sx={{ maxWidth: 700, mb: 3 }}>
					Soft greens, warm accents, and gentle shadows. Everything here is
					ready for your own components — fully responsive and comfy on mobile.
				</Typography>
				<Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
					<Button variant="contained" color="primary">
						Explore
					</Button>
					<Button
						variant="outlined"
						color="secondary"
						sx={{ borderColor: "rgba(133,186,161,0.5)" }}
					>
						Notes
					</Button>
				</Stack>
			</Box>

			{/* Placeholder Grid */}

			<Card
				variant="outlined"
				sx={{
					height: "100%",
					display: "flex",
					flexDirection: "column",
					background:
						"linear-gradient(180deg, rgba(10,46,54,0.65), rgba(14,58,67,0.9))",
					transition:
						"transform 160ms ease, box-shadow 160ms ease, border-color 160ms ease",
					":hover": {
						transform: "translateY(-3px)",
						boxShadow: "0 14px 28px rgba(0,0,0,0.45)",
						borderColor: "rgba(133,186,161,0.32)",
					},
				}}
			>
				<CardContent sx={{ flexGrow: 1 }}>Hello card</CardContent>
				<CardActions sx={{ px: 2, pb: 2 }}>
					<Button size="small" color="primary">
						Action
					</Button>
					<Button size="small" color="secondary">
						Secondary
					</Button>
				</CardActions>
			</Card>
		</Stack>
	);
}
