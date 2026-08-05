import React from 'react';

/**
 * Herosection component
 * Simple hero section for the analytics app
 */
const Herosection = ({ title = 'Welcome to PKSS2SM Analytics',
	subtitle = 'Actionable insights from your data',
	ctaText = 'Get Started',
	onCta = () => {} }) => {
	return (
		<section style={styles.container}>
			<div style={styles.inner}>
				<h1 style={styles.title}>{title}</h1>
				<p style={styles.subtitle}>{subtitle}</p>
				<div style={styles.actions}>
					<button style={styles.cta} onClick={onCta}>{ctaText}</button>
				</div>
			</div>
		</section>
	);
};

const styles = {
	container: {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		padding: '4rem 1rem',
		background: 'linear-gradient(90deg, #0f172a 0%, #0b2545 100%)',
		color: '#fff'
	},
	inner: {
		maxWidth: 960,
		textAlign: 'center'
	},
	title: {
		fontSize: '2.25rem',
		margin: 0,
		lineHeight: 1.1
	},
	subtitle: {
		fontSize: '1.125rem',
		opacity: 0.9,
		marginTop: '0.75rem'
	},
	actions: {
		marginTop: '1.5rem'
	},
	cta: {
		background: '#06b6d4',
		color: '#032',
		border: 'none',
		padding: '0.75rem 1.25rem',
		borderRadius: 8,
		cursor: 'pointer',
		fontWeight: 600
	}
};

export default Herosection;
