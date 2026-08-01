'use client'

import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import { DiffLine, DiffGroup } from "@/components/ui/diff-line";
import {
  TableRow,
  RankCell,
  ScoreCell,
  CodePreviewCell,
  LanguageCell,
} from "@/components/ui/table-row";
import { ScoreRing } from "@/components/ui/score-ring";
import {
  HeroText,
  SectionTitle,
  DescriptionText,
  MetaText,
  CodeInline,
  LabelText,
} from "@/components/ui/typography";
import { useEffect, useState } from "react";

const sampleCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`;

export default function ExamplesPage() {
  const [isChecked, setChecked] = useState(false);

  useEffect(() => {
    console.log("Toggle is now", isChecked ? "ON" : "OFF");
  }, [isChecked]);

  return (
    <main className="min-h-screen p-8 space-y-12">
      <div>
        <h1 className="text-4xl font-mono font-bold text-text-primary mb-2">
          Component Library
        </h1>
        <MetaText>All reusable UI components from the design system</MetaText>
      </div>

      {/* Typography */}
      <section>
        <SectionTitle className="mb-6">Typography</SectionTitle>
        <div className="space-y-4 p-6 border border-border-primary bg-bg-surface rounded-lg">
          <HeroText>paste your code. get roasted.</HeroText>
          <SectionTitle>detailed_analysis</SectionTitle>
          <DescriptionText>description text sample</DescriptionText>
          <MetaText>lang: javascript · 7 lines</MetaText>
          <CodeInline>function calculateTotal()</CodeInline>
          <LabelText>Field Label</LabelText>
        </div>
      </section>

      {/* Buttons */}
      <section>
        <SectionTitle className="mb-6">Buttons</SectionTitle>
        <div className="space-y-4 p-6 border border-border-primary bg-bg-surface rounded-lg">
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">roast_my_code</Button>
            <Button variant="secondary">share_roast</Button>
            <Button variant="link">view_all &gt;&gt;</Button>
            <Button variant="danger">delete_account</Button>
          </div>
        </div>
      </section>

      {/* Toggle */}
      <section>
        <SectionTitle className="mb-6">Toggle</SectionTitle>
        <div className="space-y-4 p-6 border border-border-primary bg-bg-surface rounded-lg">
          <Toggle label="roast mode" size="default" checked={isChecked} onChange={setChecked} />
        </div>
      </section>

      {/* Badges */}
      <section>
        <SectionTitle className="mb-6">Badges</SectionTitle>
        <div className="space-y-4 p-6 border border-border-primary bg-bg-surface rounded-lg">
          <div className="flex flex-wrap gap-4">
            <Badge variant="critical" size="default">critical</Badge>
            <Badge variant="warning" size="default">warning</Badge>
            <Badge variant="good" size="default">good</Badge>
            <Badge variant="verdict" size="default">needs_serious_help</Badge>
          </div>
        </div>
      </section>

      {/* Card */}
      <section>
        <SectionTitle className="mb-6">Card</SectionTitle>
        <div className="max-w-xl">
          <Card>
            <CardHeader>
              <Badge variant="critical">critical</Badge>
            </CardHeader>
            <CardContent>
              <CardTitle className="mb-2">using var instead of const/let</CardTitle>
              <CardDescription>
                the var keyword is function-scoped rather than block-scoped, which can lead
                to unexpected behavior and bugs. modern javascript uses const for immutable
                bindings and let for mutable ones.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CodeBlock */}
      {/* <section>
        <SectionTitle className="mb-6">Code Block</SectionTitle>
        <div className="max-w-2xl">
          <CodeBlock code={sampleCode} language="javascript" filename="calculate.js" />
        </div>
      </section> */}

      {/* Diff Lines */}
      <section>
        <SectionTitle className="mb-6">Diff Lines</SectionTitle>
        <div className="max-w-2xl border border-border-primary rounded-lg overflow-hidden">
          <DiffGroup>
            <DiffLine type="removed">var total = 0;</DiffLine>
            <DiffLine type="added">const total = 0;</DiffLine>
            <DiffLine type="context">{`for (let i = 0; i < items.length; i++) {`}</DiffLine>
          </DiffGroup>
        </div>
      </section>

      {/* Table Row */}
      <section>
        <SectionTitle className="mb-6">Table Row</SectionTitle>
        <div className="max-w-3xl border border-border-primary rounded-lg overflow-hidden">
          <TableRow>
            <RankCell>#1</RankCell>
            <ScoreCell score={2.1} />
            <CodePreviewCell>{`function calculateTotal(items) { var total = 0; ...`}</CodePreviewCell>
            <LanguageCell>javascript</LanguageCell>
          </TableRow>
          <TableRow>
            <RankCell>#2</RankCell>
            <ScoreCell score={5.8} />
            <CodePreviewCell>const fetchUser = async (id) await db.users...</CodePreviewCell>
            <LanguageCell>javascript</LanguageCell>
          </TableRow>
          <TableRow>
            <RankCell>#3</RankCell>
            <ScoreCell score={8.2} />
            <CodePreviewCell>import useState from react</CodePreviewCell>
            <LanguageCell>typescript</LanguageCell>
          </TableRow>
        </div>
      </section>

      {/* Score Ring */}
      <section>
        <SectionTitle className="mb-6">Score Ring</SectionTitle>
        <div className="flex flex-wrap gap-8 items-center p-6 border border-border-primary bg-bg-surface rounded-lg">
          <ScoreRing score={3.5} size="sm" />
          <ScoreRing score={3.5} />
          <ScoreRing score={3.5} size="lg" />
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <ScoreRing score={8.5} size="sm" />
              <span className="text-text-secondary text-sm font-mono">Good (8.5)</span>
            </div>
            <div className="flex items-center gap-2">
              <ScoreRing score={5.0} size="sm" />
              <span className="text-text-secondary text-sm font-mono">Warning (5.0)</span>
            </div>
            <div className="flex items-center gap-2">
              <ScoreRing score={2.1} size="sm" />
              <span className="text-text-secondary text-sm font-mono">Critical (2.1)</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}