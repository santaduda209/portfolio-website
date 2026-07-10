import svgPaths from "./svg-ajtrif9ojv";

function Navigation1() {
  return (
    <div className="bg-[#1a2b4a] relative rounded-[12px] shrink-0 size-[40px]" data-name="Navigation">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[13.523px] pr-[13.531px] relative size-full">
        <p className="[word-break:break-word] font-['Libre_Baskerville:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#f8f6f3] text-[16px] whitespace-nowrap">S</p>
      </div>
    </div>
  );
}

function Navigation2() {
  return (
    <div className="flex-[1_0_0] h-[24px] min-w-px relative" data-name="Navigation">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[24px] left-0 text-[#1a2b4a] text-[16px] top-[0.5px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
          Santa Duda
        </p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="h-[40px] relative shrink-0 w-[165.664px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Navigation1 />
        <Navigation2 />
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute h-[40px] left-0 top-0 w-[44.828px]" data-name="Link">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-[rgba(45,45,45,0.7)] top-[7px] whitespace-nowrap">Home</p>
    </div>
  );
}

function Link2() {
  return (
    <div className="absolute h-[40px] left-[76.83px] top-0 w-[45.125px]" data-name="Link">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-[rgba(45,45,45,0.7)] top-[7px] whitespace-nowrap">About</p>
    </div>
  );
}

function Link3() {
  return (
    <div className="absolute h-[40px] left-[153.95px] top-0 w-[63.234px]" data-name="Link">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-[rgba(45,45,45,0.7)] top-[7px] whitespace-nowrap">Portfolio</p>
    </div>
  );
}

function Navigation3() {
  return <div className="absolute bg-[#b87333] h-[2px] left-[249.19px] top-[38px] w-[59.406px]" data-name="Navigation" />;
}

function Container1() {
  return (
    <div className="h-[40px] relative shrink-0 w-[308.594px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Link1 />
        <Link2 />
        <Link3 />
        <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[249.19px] not-italic text-[#1a2b4a] text-[16px] top-[7px] whitespace-nowrap">Contact</p>
        <Navigation3 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex h-[80px] items-center justify-between px-[32px] relative shrink-0 w-[1048px]" data-name="Container">
      <Link />
      <Container1 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="absolute bg-[rgba(248,246,243,0.95)] content-stretch flex flex-col h-[81px] items-start left-0 pb-px top-0 w-[1048px]" data-name="Navigation">
      <div aria-hidden="true" className="absolute border-[rgba(26,43,74,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container />
    </div>
  );
}

function Container2() {
  return (
    <div className="[word-break:break-word] h-[140px] relative shrink-0 text-center w-full" data-name="Container">
      <p className="-translate-x-1/2 absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[60px] left-[492.48px] text-[#1a2b4a] text-[60px] top-0 whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>{`Let's Create Something Together`}</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[28px] left-[492px] not-italic text-[20px] text-[rgba(45,45,45,0.8)] top-[83.5px] w-[672px]">{`Based in Switzerland, working globally. I'd love to hear about your project and explore how we can collaborate.`}</p>
    </div>
  );
}

function Section() {
  return (
    <div className="h-[300px] relative shrink-0 w-full" style={{ backgroundImage: "linear-gradient(164.026deg, rgb(248, 246, 243) 0%, rgba(212, 196, 176, 0.1) 50%, rgba(125, 155, 132, 0.1) 100%)" }} data-name="Section">
      <div className="content-stretch flex flex-col items-start pt-[80px] px-[32px] relative size-full">
        <Container2 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[36px] left-0 top-0 w-[460px]" data-name="Heading 2">
      <p className="[word-break:break-word] absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[36px] left-0 text-[#1a2b4a] text-[30px] top-0 whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Get in Touch
      </p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[117px] left-0 top-[60px] w-[460px]" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[29.25px] left-0 not-italic text-[18px] text-[rgba(45,45,45,0.8)] top-[0.5px] w-[460px]">{`Whether you have a project in mind, need UX consultation, or just want to connect, I'm always open to discussing new opportunities and design challenges.`}</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pd919a80} id="Vector" stroke="var(--stroke-0, #1A2B4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p189c1170} id="Vector_2" stroke="var(--stroke-0, #1A2B4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="bg-[rgba(212,196,176,0.3)] relative rounded-[12px] shrink-0 size-[48px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[14px] relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute h-[25.195px] left-0 top-0 w-[190.883px]" data-name="Heading 3">
      <p className="[word-break:break-word] absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[25.2px] left-0 text-[#1a2b4a] text-[18px] top-[-0.5px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Email
      </p>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[53.195px] relative shrink-0 w-[190.883px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading1 />
        <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#b87333] text-[16px] top-[28.2px] whitespace-nowrap">hello@santadesigner.com</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[16px] h-[53.195px] items-start relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container8 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.peba4c00} id="Vector" stroke="var(--stroke-0, #1A2B4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d="M5 7.5H1.66667V17.5H5V7.5Z" id="Vector_2" stroke="var(--stroke-0, #1A2B4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p25677470} id="Vector_3" stroke="var(--stroke-0, #1A2B4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[rgba(212,196,176,0.3)] relative rounded-[12px] shrink-0 size-[48px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[14px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute h-[25.195px] left-0 top-0 w-[223.234px]" data-name="Heading 3">
      <p className="[word-break:break-word] absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[25.2px] left-0 text-[#1a2b4a] text-[18px] top-[-0.5px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        LinkedIn
      </p>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[53.195px] relative shrink-0 w-[223.234px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading2 />
        <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#b87333] text-[16px] top-[28.2px] whitespace-nowrap">linkedin.com/in/santadesigner</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[16px] h-[53.195px] items-start relative shrink-0 w-full" data-name="Container">
      <Container10 />
      <Container11 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p26ddc800} id="Vector" stroke="var(--stroke-0, #1A2B4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p35ba4680} id="Vector_2" stroke="var(--stroke-0, #1A2B4A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-[rgba(212,196,176,0.3)] relative rounded-[12px] shrink-0 size-[48px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[14px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[25.195px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="[word-break:break-word] absolute font-['DM_Sans:Medium',sans-serif] font-medium leading-[25.2px] left-0 text-[#1a2b4a] text-[18px] top-[-0.5px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Location
      </p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[16px] text-[rgba(45,45,45,0.7)] top-[-1px] whitespace-nowrap">Zurich, Switzerland</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[53.195px] relative shrink-0 w-[146.07px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading3 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[16px] h-[53.195px] items-start relative shrink-0 w-full" data-name="Container">
      <Container13 />
      <Container14 />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] h-[207.586px] items-start left-0 top-[209px] w-[460px]" data-name="Container">
      <Container6 />
      <Container9 />
      <Container12 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute content-stretch flex flex-col h-[128px] items-start left-0 pb-[26px] pt-[24px] px-[25px] rounded-[16px] top-[448.59px] w-[460px]" style={{ backgroundImage: "linear-gradient(164.45deg, rgba(125, 155, 132, 0.1) 0%, rgba(212, 196, 176, 0.1) 100%)" }} data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(26,43,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <p className="[word-break:break-word] font-['Inter:Italic',sans-serif] font-normal italic leading-[26px] relative shrink-0 text-[16px] text-[rgba(45,45,45,0.8)] w-full">{`"Working with clients worldwide, I bring Swiss precision and Latvian creativity to every project. Let's turn your vision into an exceptional user experience."`}</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute h-[576.586px] left-0 top-0 w-[460px]" data-name="Container">
      <Heading />
      <Paragraph />
      <Container5 />
      <Container15 />
    </div>
  );
}

function Label() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Label">
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[#1a2b4a] text-[16px] top-[-1px] whitespace-nowrap">Your Name</p>
    </div>
  );
}

function TextInput() {
  return (
    <div className="bg-[#f8f6f3] h-[50px] relative rounded-[16px] shrink-0 w-full" data-name="Text Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[16px] py-[12px] relative size-full">
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(26,43,74,0.5)] whitespace-nowrap">Santa Duda</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(26,43,74,0.2)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[82px] items-start relative shrink-0 w-full" data-name="Container">
      <Label />
      <TextInput />
    </div>
  );
}

function Label1() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Label">
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[#1a2b4a] text-[16px] top-[-1px] whitespace-nowrap">Email Address</p>
    </div>
  );
}

function EmailInput() {
  return (
    <div className="bg-[#f8f6f3] h-[50px] relative rounded-[16px] shrink-0 w-full" data-name="Email Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[16px] py-[12px] relative size-full">
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-[rgba(26,43,74,0.5)] whitespace-nowrap">santa@example.com</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(26,43,74,0.2)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[82px] items-start relative shrink-0 w-full" data-name="Container">
      <Label1 />
      <EmailInput />
    </div>
  );
}

function Label2() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Label">
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-0 not-italic text-[#1a2b4a] text-[16px] top-[-1px] whitespace-nowrap">Your Message</p>
    </div>
  );
}

function TextArea() {
  return (
    <div className="bg-[#f8f6f3] h-[170px] relative rounded-[16px] shrink-0 w-full" data-name="Text Area">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start px-[16px] py-[12px] relative size-full">
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[rgba(26,43,74,0.5)] whitespace-nowrap">Tell me about your project...</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(26,43,74,0.2)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[208.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Label2 />
      <TextArea />
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[121.14px] size-[18px] top-[3px]" data-name="Icon">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_10_830)" id="Icon">
          <path d={svgPaths.p26c16f70} id="Vector" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p7fc5d00} id="Vector_2" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_10_830">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Contact() {
  return (
    <div className="absolute h-[24px] left-[127.43px] top-[12px] w-[139.141px]" data-name="Contact">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[57.5px] not-italic text-[#f8f6f3] text-[16px] text-center top-[-1px] whitespace-nowrap">Send Message</p>
      <Icon3 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#1a2b4a] h-[48px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <Contact />
    </div>
  );
}

function Form() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[492.5px] items-start relative shrink-0 w-full" data-name="Form">
      <Container17 />
      <Container18 />
      <Container19 />
      <Button />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_20px_12.5px_rgba(0,0,0,0.1),0px_8px_5px_rgba(0,0,0,0.1)] flex flex-col h-[576.586px] items-start left-[524px] pb-px pt-[33px] px-[33px] rounded-[16px] top-0 w-[460px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(26,43,74,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Form />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[576.586px] relative shrink-0 w-full" data-name="Container">
      <Container4 />
      <Container16 />
    </div>
  );
}

function Section1() {
  return (
    <div className="bg-white h-[736.586px] relative shrink-0 w-full" data-name="Section">
      <div className="content-stretch flex flex-col items-start pt-[80px] px-[32px] relative size-full">
        <Container3 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute h-[40px] left-0 top-0 w-[896px]" data-name="Heading 2">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['DM_Sans:Bold',sans-serif] font-bold leading-[40px] left-[447.65px] text-[36px] text-center text-white top-[0.5px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14" }}>
        Available for Freelance Projects
      </p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[97.5px] left-[112px] top-[64px] w-[672px]" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[32.5px] left-[336px] not-italic text-[#d4c4b0] text-[20px] text-center top-[-1px] w-[672px]">{`I'm currently accepting select freelance projects for Q2 2026. If you're looking for a dedicated UX/UI designer who values research, empathy, and precision, let's talk.`}</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[28px] left-[76.73px] not-italic text-[18px] text-center text-white top-0 whitespace-nowrap">24-48 hours</p>
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[4px] h-[76px] items-start left-[167.96px] pt-[12px] px-[24px] rounded-[16px] top-[193.5px] w-[201.258px]" data-name="Container">
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#d4c4b0] text-[14px] text-center whitespace-nowrap">Typical Response Time</p>
      <Paragraph3 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[53.5px] not-italic text-[#d4c4b0] text-[14px] text-center top-[0.5px] whitespace-nowrap">Project Duration</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[28px] left-[52.94px] not-italic text-[18px] text-center text-white top-0 whitespace-nowrap">2-6 months</p>
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[4px] h-[76px] items-start left-[385.22px] pt-[12px] px-[24px] rounded-[16px] top-[193.5px] w-[154.594px]" data-name="Container">
      <Paragraph4 />
      <Paragraph5 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[61.82px] not-italic text-[#d4c4b0] text-[14px] text-center top-[0.5px] whitespace-nowrap">Working Hours</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex flex-col gap-[4px] h-[76px] items-start left-[555.81px] pt-[12px] px-[24px] rounded-[16px] top-[193.5px] w-[172.227px]" data-name="Container">
      <Paragraph6 />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-center text-white whitespace-nowrap">CET Timezone</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[269.5px] relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Paragraph2 />
      <Container21 />
      <Container22 />
      <Container23 />
    </div>
  );
}

function Section2() {
  return (
    <div className="h-[429.5px] relative shrink-0 w-full" style={{ backgroundImage: "linear-gradient(157.715deg, rgb(26, 43, 74) 0%, rgb(27, 43, 72) 7.1429%, rgb(29, 44, 70) 14.286%, rgb(30, 44, 68) 21.429%, rgb(32, 44, 66) 28.571%, rgb(33, 44, 64) 35.714%, rgb(35, 44, 62) 42.857%, rgb(36, 45, 60) 50%, rgb(37, 45, 58) 57.143%, rgb(39, 45, 56) 64.286%, rgb(40, 45, 54) 71.429%, rgb(41, 45, 52) 78.571%, rgb(42, 45, 49) 85.714%, rgb(44, 45, 47) 92.857%, rgb(45, 45, 45) 100%)" }} data-name="Section">
      <div className="content-stretch flex flex-col items-start pt-[80px] px-[76px] relative size-full">
        <Container20 />
      </div>
    </div>
  );
}

function MainContent() {
  return (
    <div className="absolute content-stretch flex flex-col h-[1466.086px] items-start left-0 top-[81px] w-[1048px]" data-name="Main Content">
      <Section />
      <Section1 />
      <Section2 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['DM_Sans:9pt_Regular',sans-serif] font-normal leading-[28px] left-0 text-[#f8f6f3] text-[18px] top-0 whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 9" }}>
        Santa Duda
      </p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#d4c4b0] text-[14px] top-[0.5px] whitespace-nowrap">UX/UI Designer based in Switzerland</p>
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[52px] relative shrink-0 w-[244.32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Paragraph7 />
        <Paragraph8 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[33.33%_8.33%_12.5%_41.67%]" data-name="Vector">
        <div className="absolute inset-[-7.69%_-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 12.5">
            <path d={svgPaths.p21836480} id="Vector" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[12.5%] left-[8.33%] right-3/4 top-[37.5%]" data-name="Vector">
        <div className="absolute inset-[-8.33%_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 11.6667">
            <path d={svgPaths.p1a426680} id="Vector" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[8.33%] right-3/4 top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 5">
            <path d={svgPaths.p29efb800} id="Vector" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LinkLinkedIn() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Link - LinkedIn">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[16.67%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-6.25%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 15">
            <path d={svgPaths.p2b3c0500} id="Vector" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_8.33%_45.85%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-16.68%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3335 6.66345">
            <path d={svgPaths.p38f0cf80} id="Vector" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LinkEmail() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="Link - Email">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
            <path d={svgPaths.p1aaf0300} id="Vector" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[33.15%_33.15%_33.51%_33.51%]" data-name="Vector">
        <div className="absolute inset-[-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33334 8.33334">
            <path d={svgPaths.p1a50b2f0} id="Vector" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[27.08%_27.04%_72.92%_72.92%]" data-name="Vector">
        <div className="absolute inset-[-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.675 1.66667">
            <path d="M0.833333 0.833333H0.841667" id="Vector" stroke="var(--stroke-0, #F8F6F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LinkInstagram() {
  return (
    <div className="flex-[1_0_0] h-[36px] min-w-px relative" data-name="Link - Instagram">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] px-[8px] relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[36px] relative shrink-0 w-[156px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
        <LinkLinkedIn />
        <LinkEmail />
        <LinkInstagram />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex h-[52px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container26 />
      <Container27 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-[491.94px] not-italic text-[#d4c4b0] text-[14px] text-center top-[0.5px] whitespace-nowrap">© 2026 Santa Duda. All rights reserved.</p>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[25px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(248,246,243,0.1)] border-solid border-t inset-0 pointer-events-none" />
      <Paragraph9 />
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[32px] items-start px-[32px] relative size-full">
        <Container25 />
        <Container28 />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#1a2b4a] content-stretch flex flex-col h-[225px] items-start left-0 pt-[48px] top-[1547.09px] w-[1048px]" data-name="Footer">
      <Container24 />
    </div>
  );
}

function RootLayout() {
  return (
    <div className="h-[1772.086px] relative shrink-0 w-full" data-name="RootLayout">
      <Navigation />
      <MainContent />
      <Footer />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col h-[772px] items-start relative shrink-0 w-[1048px]" data-name="Body">
      <RootLayout />
    </div>
  );
}

export default function UxUiDesignerPortfolioWebsite() {
  return (
    <div className="bg-[#f8f6f3] content-stretch flex flex-col items-start relative size-full" data-name="UX/UI Designer Portfolio Website">
      <Body />
    </div>
  );
}