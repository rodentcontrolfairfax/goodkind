import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { products, categorySlug } from '@/lib/products'
import { SiteShell, ProductCard } from '@/components/site-shell'
import { seoMeta, siteUrl, breadcrumbLd } from '@/lib/seo'
import { productSeo } from '@/lib/seo-data'

export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const p=products.find(x=>x.slug===slug); if(!p) return {}
 const seo=productSeo[p.slug]
 return seoMeta({title:seo.title,description:seo.description,path:`/products/${p.slug}`,image:p.image})
}
const step:Record<string,string>={'Toner Pads':'After cleansing, before serum. Start 2–3 times a week if your skin is sensitive, and patch test first.','Masks':'After cleansing and toner, in the evening. Follow the pack timing and do not layer strong exfoliants the same night.','Serums':'After toner, before moisturizer. A few drops is enough; introduce one new active at a time.','Barrier Creams':'Last step at night, or before sunscreen in the morning. Especially useful in cold USA winter air and heated rooms.','Toners & Cleansers':'First steps of the routine: cleanse gently, then pat toner in with hands rather than rubbing.','Eye & Lip Care':'Evening, after moisturizer, or before makeup when you want a smoother base.','Sunscreen':'Last morning step, two finger-lengths for face and neck. Reapply outdoors; check the SPF label on your local listing.','Gifts & Sets':'A simple starter or gift routine. Patch test each step and add products one at a time.','Makeup':'After sunscreen in the morning. Start with a thin layer and build coverage only where you need it.','Hair Care':'On wash days or after styling, focusing on mid-lengths and ends rather than roots.','Body Care':'After a shower on slightly damp skin; layer mist over lotion if you want the scent to last longer.','Skincare Tools':'Evening, on clean skin, exactly as the device instructions say. Do not use over broken or irritated skin.'}
const benefit:Record<string,string>={'Toner Pads':'One swipe gives you the exfoliating or calming toner step without extra bottles, which is why pads are the easiest routine upgrade for visible pores and rough texture.','Masks':'A mask is the fastest visible reset in a routine: deep hydration and a smoother, glowier look before an event, a photo day or a dry winter week.','Serums':'A serum is where your routine targets one concern properly — glow, uneven tone or texture — in a few drops, so one bottle lasts and the step is easy to keep daily.','Barrier Creams':'A barrier cream stops the tight, flaky, stinging feeling that makes people quit routines, and it seals in every hydrating step under it, especially in heated USA winter rooms.','Toners & Cleansers':'Getting cleansing and toning right means every serum after it works on clean, comfortable skin instead of makeup, SPF residue and dryness.','Eye & Lip Care':'Small, targeted care for the two areas that show tiredness first: under-eyes look fresher and lips stay soft instead of cracked through winter.','Sunscreen':'Daily SPF protects the glow you are building and helps prevent new dark spots; a light Korean texture is the one people actually wear every morning under makeup.','Gifts & Sets':'A set removes the guesswork: matched steps in one box, ideal for beginners or as a gift that will genuinely be used.','Makeup':'Korean cushion and tint makeup gives the glass-skin finish — light, dewy coverage — without a heavy foundation feel.','Hair Care':'A weekly mask or a few drops of oil essence is the difference between dry, rough ends and soft, shiny hair that styles easily.','Body Care':'Body lotion and mist layering keeps skin comfortable and scent lasting all day, the small daily luxury USA shoppers reorder most.','Skincare Tools':'A device step suits advanced routines that want an at-home ritual to support product absorption and glow care, used exactly as directed.'}
const guideFor:Record<string,[string,string]>={'Toner Pads':['/guides/toner-pads-guide','Read our toner pads guide'],'Barrier Creams':['/guides/barrier-repair-guide','Read our barrier repair guide'],'Serums':['/guides/ingredient-guide','Read our ingredient guide'],'Gifts & Sets':['/guides/skincare-gifts-guide','Read our skincare gifts guide'],'Masks':['/guides/korean-skincare-routine','See the full routine order'],'Sunscreen':['/guides/korean-skincare-routine','See where SPF fits in the routine']}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const p=products.find(x=>x.slug===slug); if(!p) notFound()
 const alts=products.filter(x=>x.category===p.category&&x.slug!==p.slug).slice(0,4)
 const guide=guideFor[p.category]||['/guides/glass-skin-routine','Build your glass skin routine']
 const jsonLd=[
  {'@context':'https://schema.org','@type':'Product',name:p.name,brand:{'@type':'Brand',name:p.brand},category:p.category,description:productSeo[p.slug].description,image:siteUrl+p.image,url:siteUrl+`/products/${p.slug}`,sku:p.asin},
  breadcrumbLd([{name:'Home',path:'/'},{name:p.category,path:`/category/${categorySlug(p.category)}`},{name:p.name,path:`/products/${p.slug}`}]),
 ]
 return <SiteShell>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>
  <section className="detail-grid">
   <div className="detail-media"><div className="detail-image"><img width={800} height={800} src={p.image} alt={`${p.name} — ${p.keyword}`}/></div><p className="disclosure-note">As an Amazon Associate I earn from qualifying purchases.</p><a className="button button-dark detail-amazon-button" href={p.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Check Amazon Price →</a><p className="disclosure-note">As an Amazon Associate I earn from qualifying purchases.</p></div>
   <div className="detail-copy">
    <p className="breadcrumb"><Link href="/">Home</Link> / <Link href={`/category/${categorySlug(p.category)}`}>{p.category}</Link> / {p.name}</p>
    <p className="eyebrow">{p.category.toUpperCase()} · {p.brand.toUpperCase()}</p>
    <h1>{p.name}</h1>
    <p><strong>{p.bestFor}?</strong> This is the {p.category.toLowerCase()} find USA shoppers look for for “{p.keyword}” — here is exactly who it suits, how it compares, and why it earns its place before you spend anything.</p>
    <p><strong>Best for:</strong> {p.bestFor}.</p>
    <p><strong>Our verdict:</strong> Choose {p.name} if your main goal is {p.bestFor.toLowerCase()}. If your goal is different, compare the two finds below first — the right pick is the one that matches your skin, not the most famous name.</p>
    <p>{p.description}</p>
    <p className="disclosure-note">As an Amazon Associate I earn from qualifying purchases. Research-based pick, not a hands-on lab test.</p>
    <h2>Why buy this — the benefit</h2>
    <p>{benefit[p.category]} This {p.brand} pick is here because shoppers searching “{p.keyword}” look for it: it is a real, find with an exact Amazon listing, selected from researched listings rather than paid placement.</p>
    <h2>Key ingredients and what to check</h2>
    <p>Check the full ingredient list on the exact {p.brand} listing before ordering, especially if you avoid fragrance, exfoliating acids, retinoids or specific botanical extracts. The product name and listing highlight “{p.keyword}”; confirm concentration, pack size and directions there, because formulas can change.</p>
    <h2>Who it fits</h2>
    <p><strong>Best fit:</strong> {p.bestFor}. If that sounds like your skin or your routine goal, this is the step to consider first in {p.category}. Not sure of your skin type? Start from our <Link className="text-link" href="/shop-by-skin-type">shop by skin type guide</Link> and compare only the finds that match you.</p>
    <h2>Who should skip it</h2>
    <p>Skip it if you have a known allergy to its ingredients, or very reactive skin that has not patch tested first. If you are pregnant, breastfeeding or using prescription skin treatments, check the full ingredient list on the listing and ask a pharmacist or clinician before adding new actives. Persistent rash, pain or swelling needs medical advice, not another product.</p>
    <h2>How to use — routine step</h2>
    <p>{step[p.category]} Introduce one new product at a time and give your routine a few consistent weeks before judging it — changing everything at once makes it impossible to tell what is helping or irritating your skin.</p>
    <h2>Honest pros and cons</h2>
    <p><strong>Pros:</strong> researched {p.brand} product with an exact Amazon listing; easy to fit into a USA routine, and simple to reorder when you run out. <strong>Cons:</strong> shades, sizes and sellers can differ between listings, so confirm the exact option before ordering. Popular products also attract copycat listings, so check the brand name and seller carefully.</p>
    <h2>Compare before you choose</h2>
    <table className="compare-table"><thead><tr><th>Find</th><th>Best for</th><th>Why choose it</th></tr></thead><tbody>
     <tr><td><strong>{p.name}</strong></td><td>{p.bestFor}</td><td>Our pick here: strongest match if your goal is {p.bestFor.toLowerCase()}, with an exact Amazon listing.</td></tr>
     {alts.slice(0,2).map(a=><tr key={a.slug}><td><Link className="text-link" href={`/products/${a.slug}`}>{a.name}</Link></td><td>{a.bestFor}</td><td>Choose this instead if {a.bestFor.toLowerCase()} fits you better.</td></tr>)}
    </tbody></table>
    <p><strong>Why this one is better for you:</strong> only if it matches your goal above{alts[0]&&alts[1] ? <> — unlike {alts[0].name} ({alts[0].bestFor.toLowerCase()}) or {alts[1].name} ({alts[1].bestFor.toLowerCase()}), this is the pick when {p.bestFor.toLowerCase()} is what you need</> : null}. A product is not better because it is viral — it is better when its best-for matches your skin, your routine step is missing, and you will actually use it consistently.</p>
    <h2>Why buy on Amazon</h2>
    <p>The button goes to the exact {p.brand} listing, not a search page, so you see the real pack size, shade or count, the seller name, delivery options for your delivery address, and the live price before you decide. Prices change often, which is why we never print a manual price here.</p>
    <h2>Before you order — checklist</h2>
    <ul>
     <li>Confirm the exact pack size, shade or count on the Amazon listing.</li>
     <li>Check the seller name matches the brand or a reputable retailer.</li>
     <li>Confirm delivery options and the exact label on the listing.</li>
     <li>Read the ingredient list if your skin is sensitive or allergy-prone.</li>
     <li>Prices change on Amazon, so we never print a manual price here — tap the button for the live price.</li>
    </ul>
    <h2>USA buyer notes</h2>
    <p><strong>Before ordering:</strong> check delivery, exact pack or shade, and ingredients on the listing. Think cost-per-use: a product you finish is better value than a viral one you quit.</p>
    <p><strong>Seller check:</strong> confirm the seller is the brand store or Amazon, and check the exact pack or shade; very cheap third-party listings of viral products are a counterfeit risk.</p>
    {p.category==='Sunscreen'&&<p><strong>Sunscreen label check:</strong> Formulas and SPF labels can differ by listing. Trust only the SPF shown on the exact listing.</p>}
    {p.category==='Makeup'&&<p><strong>Shade check:</strong> confirm your shade and undertone on the listing first. Korean cushion shades run light for some skin tones, and shade mismatch is the main reason for makeup returns.</p>}
    {/pdrn/i.test(p.name+p.keyword)&&<p><strong>Honest PDRN note:</strong> PDRN is trending for glow and hydration routines, but topical evidence is still emerging. Treat it as a hydrating routine step, not a medical repair treatment.</p>}
    {/retinal|retinol/i.test(p.name+p.keyword)&&<p><strong>Retinal caution:</strong> start slowly at night, patch test, use sunscreen every morning, do not layer strong exfoliants at first, and avoid retinoids if pregnant unless a clinician advises otherwise.</p>}
    {/niacinamide 10/i.test(p.name)&&<p><strong>Strength note:</strong> 10% niacinamide is strong; sensitive skin may prefer a lower strength or fewer uses per week.</p>}
    <h2>Common questions</h2>
    <p><strong>Is the price shown here?</strong> No. Amazon prices change, so tap the button to see the live price. <strong>Is this tested by Goodkind?</strong> Picks are research-based from listings and brand information, not hands-on lab tests, and nothing here is medical advice. <strong>How fast will I see a difference?</strong> Cosmetic products need consistent use; most routines need several weeks, and sunscreen every morning protects the progress you make.</p>
    <p className="disclosure-note">As an Amazon Associate I earn from qualifying purchases.</p>
    <a className="button button-dark" href={p.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">Check Amazon Price →</a>
    <p><Link className="text-link" href={`/category/${categorySlug(p.category)}`}>More {p.category} finds →</Link></p>
    <p><Link className="text-link" href={guide[0]}>{guide[1]} →</Link></p>
   </div>
  </section>
  {alts.length>0&&<section className="shop-section"><div className="section-heading"><div><p className="eyebrow">ALSO IN {p.category.toUpperCase()}</p><h2>Worth comparing<span>.</span></h2></div></div><div className="product-grid">{alts.map(a=><ProductCard key={a.slug} p={a}/>)}</div></section>}
 </SiteShell>
}
