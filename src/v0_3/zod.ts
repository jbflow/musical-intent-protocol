import { z } from "zod";
import {
  ParameterUnit,
  ParametersTarget,
  Role,
  Source,
  TargetRef,
  TimbreAttribute,
  TimbreChange,
} from "./mip";

const roleValues = [
  "drums",
  "percussion",
  "kick",
  "snare",
  "clap",
  "hihat",
  "toms",
  "cymbals",
  "bass",
  "subbass",
  "lead",
  "pad",
  "arp",
  "pluck",
  "keys",
  "piano",
  "organ",
  "synth",
  "guitar",
  "acoustic_guitar",
  "electric_guitar",
  "strings",
  "brass",
  "woodwinds",
  "orchestra",
  "vocal",
  "lead_vocal",
  "backing_vocal",
  "choir",
  "fx",
  "riser",
  "impact",
  "sweep",
  "texture",
  "atmosphere",
  "ambience",
  "noise",
  "master",
  "group",
  "bus",
  "reference",
 ] as const satisfies readonly Role[];

const roleCategoryValues = [
  "rhythm",
  "bass",
  "harmony",
  "melody",
  "vocal",
  "texture",
  "fx",
  "utility",
] as const;

const sourceValues = ["ui", "speech", "api", "midi", "osc", "test"] as const satisfies readonly Source[];

const timbreAttributes = [
  "warmth",
  "brightness",
  "punch",
  "width",
  "distance",
  "space",
  "energy",
  "tightness",
] as const satisfies readonly TimbreAttribute[];

export const TargetRefSchema: z.ZodType<TargetRef> = z
  .object({
    role: z.enum(roleValues).optional(),
    role_category: z.enum(roleCategoryValues).optional(),
    role_detail: z.string().optional(),
    track_name: z.string().optional(),
    track_id: z.string().optional(),
    clip_name: z.string().optional(),
    clip_id: z.string().optional(),
    scene_name: z.string().optional(),
    scene_id: z.string().optional(),
  })
  .strict();

const TransportPlaySchema = z.object({ action: z.literal("play") }).strict();
const TransportStopSchema = z.object({ action: z.literal("stop") }).strict();
const TransportRecordSchema = z.object({ action: z.literal("record") }).strict();
const TransportToggleRecordSchema = z
  .object({ action: z.literal("toggle_record") })
  .strict();
const TransportLocateBarsSchema = z
  .object({
    action: z.literal("locate"),
    bars: z.number(),
    beats: z.number().optional(),
  })
  .strict();
const TransportLocateTimecodeSchema = z
  .object({
    action: z.literal("locate"),
    timecode: z.string(),
  })
  .strict();
const TransportLocateCueSchema = z
  .object({
    action: z.literal("locate"),
    cue_name: z.string(),
  })
  .strict();
const TransportCreateCueSchema = z
  .object({
    action: z.literal("create_cue"),
    name: z.string().optional(),
    bars: z.number().optional(),
    beats: z.number().optional(),
  })
  .strict();
const TransportRenameCueSchema = z
  .object({
    action: z.literal("rename_cue"),
    cue_name: z.string(),
    new_name: z.string(),
  })
  .strict();
const TransportDeleteCueSchema = z
  .object({
    action: z.literal("delete_cue"),
    cue_name: z.string(),
  })
  .strict();
const TransportSetTempoSchema = z
  .object({
    action: z.literal("set_tempo"),
    bpm: z.number(),
  })
  .strict();
const TransportSetTimeSignatureSchema = z
  .object({
    action: z.literal("set_time_signature"),
    numerator: z.number().int().positive(),
    denominator: z.number().int().positive(),
  })
  .strict();
const TransportMetronomeOnSchema = z
  .object({ action: z.literal("metronome_on") })
  .strict();
const TransportMetronomeOffSchema = z
  .object({ action: z.literal("metronome_off") })
  .strict();
const TransportLoopOnSchema = z.object({ action: z.literal("loop_on") }).strict();
const TransportLoopOffSchema = z
  .object({ action: z.literal("loop_off") })
  .strict();
const TransportSetLoopSchema = z
  .object({
    action: z.literal("set_loop"),
    startBars: z.number(),
    lengthBars: z.number(),
  })
  .strict();

export const TransportIntentSchema = z.union([
  TransportPlaySchema,
  TransportStopSchema,
  TransportRecordSchema,
  TransportToggleRecordSchema,
  TransportLocateBarsSchema,
  TransportLocateTimecodeSchema,
  TransportLocateCueSchema,
  TransportCreateCueSchema,
  TransportRenameCueSchema,
  TransportDeleteCueSchema,
  TransportSetTempoSchema,
  TransportSetTimeSignatureSchema,
  TransportMetronomeOnSchema,
  TransportMetronomeOffSchema,
  TransportLoopOnSchema,
  TransportLoopOffSchema,
  TransportSetLoopSchema,
]);

const StructureCreateTrackSchema = z
  .object({
    action: z.literal("create_track"),
    role: z.enum(roleValues).optional(),
    type: z.enum(["audio", "midi", "return"]).optional(),
  })
  .strict();
const StructureRenameTrackSchema = z
  .object({
    action: z.literal("rename_track"),
    target: TargetRefSchema,
    name: z.string(),
  })
  .strict();
const StructureDuplicateTrackSchema = z
  .object({
    action: z.literal("duplicate_track"),
    target: TargetRefSchema,
    name: z.string().optional(),
  })
  .strict();
const StructureRemoveTrackSchema = z
  .object({
    action: z.literal("remove_track"),
    target: TargetRefSchema,
  })
  .strict();
const StructureSelectTrackSchema = z
  .object({ action: z.literal("select_track"), target: TargetRefSchema })
  .strict();
const StructureArmTrackSchema = z
  .object({ action: z.literal("arm_track"), target: TargetRefSchema })
  .strict();
const StructureDisarmTrackSchema = z
  .object({ action: z.literal("disarm_track"), target: TargetRefSchema })
  .strict();
const StructureMuteSchema = z
  .object({ action: z.literal("mute"), target: TargetRefSchema })
  .strict();
const StructureUnmuteSchema = z
  .object({ action: z.literal("unmute"), target: TargetRefSchema })
  .strict();
const StructureSoloSchema = z
  .object({ action: z.literal("solo"), target: TargetRefSchema })
  .strict();
const StructureUnsoloSchema = z
  .object({ action: z.literal("unsolo"), target: TargetRefSchema })
  .strict();
const StructureLoadDeviceSchema = z
  .object({
    action: z.literal("load_device"),
    target: TargetRefSchema,
    device: z.string(),
    kind: z.enum(["instrument", "effect"]),
  })
  .strict();
const StructureSelectDeviceSchema = z
  .object({
    action: z.literal("select_device"),
    target: TargetRefSchema,
    device_name: z.string(),
  })
  .strict();
const StructureRenameDeviceSchema = z
  .object({
    action: z.literal("rename_device"),
    target: TargetRefSchema,
    device_name: z.string(),
    name: z.string(),
  })
  .strict();
const StructureDeleteDeviceSchema = z
  .object({
    action: z.literal("delete_device"),
    target: TargetRefSchema,
    device_name: z.string(),
  })
  .strict();
const StructureSelectClipSchema = z
  .object({ action: z.literal("select_clip"), target: TargetRefSchema })
  .strict();
const StructureRenameClipSchema = z
  .object({
    action: z.literal("rename_clip"),
    target: TargetRefSchema,
    name: z.string(),
  })
  .strict();
const StructureDeleteClipSchema = z
  .object({ action: z.literal("delete_clip"), target: TargetRefSchema })
  .strict();
const StructureDuplicateClipSchema = z
  .object({
    action: z.literal("duplicate_clip"),
    target: TargetRefSchema,
    name: z.string().optional(),
  })
  .strict();
const StructureSelectSceneSchema = z
  .object({ action: z.literal("select_scene"), target: TargetRefSchema })
  .strict();
const StructureDeleteSceneSchema = z
  .object({ action: z.literal("delete_scene"), target: TargetRefSchema })
  .strict();
const StructureRenameSceneSchema = z
  .object({
    action: z.literal("rename_scene"),
    target: TargetRefSchema,
    name: z.string(),
  })
  .strict();
const StructureDuplicateSceneSchema = z
  .object({
    action: z.literal("duplicate_scene"),
    target: TargetRefSchema,
    name: z.string().optional(),
  })
  .strict();
const StructureCreateSceneSchema = z
  .object({
   action: z.literal("create_scene"),
   name: z.string().optional(),
  })
  .strict();
const StructureCreateClipSchema = z
  .object({
   action: z.literal("create_clip"),
   target: TargetRefSchema,
   slot: z.number().int().min(1),
   length_beats: z.number().positive(),
   name: z.string().optional(),
  })
  .strict();
const StructureMoveDeviceSchema = z
  .object({
   action: z.literal("move_device"),
   target: TargetRefSchema,
   device_index: z.number().int().min(0).optional(),
   device_name: z.string().optional(),
   to_index: z.number().int().min(0).optional(),
   direction: z.enum(["left", "right"]).optional(),
  })
  .strict()
  .refine((v) => (v.device_index === undefined) !== (v.device_name === undefined), {
   message: "Exactly one of device_index or device_name is required",
  })
  .refine((v) => (v.to_index === undefined) !== (v.direction === undefined), {
   message: "Exactly one of to_index or direction is required",
  });

export const StructureIntentSchema = z.union([
  StructureCreateTrackSchema,
  StructureRenameTrackSchema,
  StructureDuplicateTrackSchema,
  StructureRemoveTrackSchema,
  StructureSelectTrackSchema,
  StructureArmTrackSchema,
  StructureDisarmTrackSchema,
  StructureMuteSchema,
  StructureUnmuteSchema,
  StructureSoloSchema,
  StructureUnsoloSchema,
  StructureLoadDeviceSchema,
  StructureSelectDeviceSchema,
  StructureRenameDeviceSchema,
  StructureDeleteDeviceSchema,
  StructureSelectClipSchema,
  StructureRenameClipSchema,
  StructureDeleteClipSchema,
  StructureDuplicateClipSchema,
  StructureSelectSceneSchema,
  StructureDeleteSceneSchema,
  StructureRenameSceneSchema,
  StructureDuplicateSceneSchema,
  StructureCreateSceneSchema,
  StructureCreateClipSchema,
  StructureMoveDeviceSchema,
]);

const MusicQuantizeSchema = z
  .object({
    action: z.literal("quantize"),
    target: TargetRefSchema,
    strength: z.number().min(0).max(1),
  })
  .strict();
const MusicTransposeSchema = z
  .object({
    action: z.literal("transpose"),
    target: TargetRefSchema,
    semitones: z.number().int(),
  })
  .strict();
const MusicSetKeySignatureSchema = z
  .object({
    action: z.literal("set_key_signature"),
    key: z.string(),
    scale: z.enum(["major", "minor"]),
  })
  .strict();

const pitchClassValues = [
  "C",
  "C#",
  "Db",
  "D",
  "D#",
  "Eb",
  "E",
  "F",
  "F#",
  "Gb",
  "G",
  "G#",
  "Ab",
  "A",
  "A#",
  "Bb",
  "B",
] as const;

const scaleTypeValues = [
  "major",
  "minor",
  "harmonic_minor",
  "melodic_minor",
  "dorian",
  "phrygian",
  "lydian",
  "mixolydian",
  "locrian",
  "pentatonic_major",
  "pentatonic_minor",
  "blues",
  "chromatic",
  "whole_tone",
  "diminished",
] as const;

const NoteEventSchema = z
  .object({
    note_id: z.string().optional(),
    pitch: z.string(),
    start_beats: z.number(),
    duration_beats: z.number().positive(),
    velocity: z.number().min(0).max(1).optional(),
    channel: z.number().int().min(1).max(16).optional(),
  })
  .strict();

const NoteSelectionSchema = z
  .object({
    note_ids: z.array(z.string()).optional(),
    pitches: z.array(z.string()).optional(),
    pitch_classes: z.enum(pitchClassValues).array().optional(),
    time_range: z
      .object({
        start_beats: z.number(),
        end_beats: z.number(),
      })
      .strict()
      .optional(),
    velocity_range: z
      .object({
        min: z.number().min(0).max(1),
        max: z.number().min(0).max(1),
      })
      .strict()
      .optional(),
  })
  .strict();

const NoteOperationSchema = z.union([
  z.object({ type: z.literal("set_velocity"), velocity: z.number().min(0).max(1) }).strict(),
  z.object({ type: z.literal("set_duration"), duration_beats: z.number().positive() }).strict(),
  z.object({ type: z.literal("set_start"), start_beats: z.number() }).strict(),
  z.object({ type: z.literal("set_pitch"), pitch: z.string() }).strict(),
  z.object({ type: z.literal("transpose"), semitones: z.number().int() }).strict(),
  z.object({ type: z.literal("quantize"), strength: z.number().min(0).max(1) }).strict(),
  z.object({ type: z.literal("humanize"), amount: z.number().min(0).max(1) }).strict(),
]);

const MusicAddNotesSchema = z
  .object({
    action: z.literal("add_notes"),
    target: TargetRefSchema,
    notes: z.array(NoteEventSchema).min(1),
  })
  .strict();

const MusicRemoveNotesSchema = z
  .object({
    action: z.literal("remove_notes"),
    target: TargetRefSchema,
    selection: NoteSelectionSchema,
  })
  .strict();

const MusicEditNotesSchema = z
  .object({
    action: z.literal("edit_notes"),
    target: TargetRefSchema,
    selection: NoteSelectionSchema,
    operation: NoteOperationSchema,
  })
  .strict();

export const MusicIntentSchema = z.union([
  MusicQuantizeSchema,
  MusicTransposeSchema,
  MusicSetKeySignatureSchema,
  MusicAddNotesSchema,
  MusicRemoveNotesSchema,
  MusicEditNotesSchema,
]);

const HarmonySetKeySchema = z
  .object({
    action: z.literal("set_key"),
    tonic: z.enum(pitchClassValues),
    scale: z.enum(scaleTypeValues),
  })
  .strict();

const HarmonySetChordSchema = z
  .object({
    action: z.literal("set_chord"),
    chord: z.string(),
    target: TargetRefSchema.optional(),
  })
  .strict();

const HarmonySetChordProgressionSchema = z
  .object({
    action: z.literal("set_chord_progression"),
    progression: z.array(z.string()).min(1),
    notation: z.enum(["roman", "symbols"]).optional(),
    target: TargetRefSchema.optional(),
  })
  .strict();

const HarmonySetPitchRangeSchema = z
  .object({
    action: z.literal("set_pitch_range"),
    low: z.string(),
    high: z.string(),
    target: TargetRefSchema.optional(),
  })
  .strict();

export const HarmonyIntentSchema = z.union([
  HarmonySetKeySchema,
  HarmonySetChordSchema,
  HarmonySetChordProgressionSchema,
  HarmonySetPitchRangeSchema,
]);

const RhythmSetGrooveSchema = z
  .object({
    action: z.literal("set_groove"),
    groove: z.enum(["straight", "swing", "shuffle", "triplet", "dotted"]),
    target: TargetRefSchema.optional(),
  })
  .strict();

const RhythmSetSwingSchema = z
  .object({
    action: z.literal("set_swing"),
    amount: z.number().min(0).max(1),
    target: TargetRefSchema.optional(),
  })
  .strict();

const RhythmSetSubdivisionSchema = z
  .object({
    action: z.literal("set_subdivision"),
    subdivision: z.enum(["1/1", "1/2", "1/4", "1/8", "1/16", "1/32", "1/8T", "1/16T"]),
    target: TargetRefSchema.optional(),
  })
  .strict();

const RhythmSetPatternSchema = z
  .object({
    action: z.literal("set_rhythm_pattern"),
    pattern: z.string(),
    target: TargetRefSchema.optional(),
  })
  .strict();

const RhythmSetDensitySchema = z
  .object({
    action: z.literal("set_density"),
    density: z.number().min(0).max(1),
    target: TargetRefSchema.optional(),
  })
  .strict();

const RhythmHumanizeTimingSchema = z
  .object({
    action: z.literal("humanize_timing"),
    amount: z.number().min(0).max(1),
    target: TargetRefSchema.optional(),
  })
  .strict();

export const RhythmIntentSchema = z.union([
  RhythmSetGrooveSchema,
  RhythmSetSwingSchema,
  RhythmSetSubdivisionSchema,
  RhythmSetPatternSchema,
  RhythmSetDensitySchema,
  RhythmHumanizeTimingSchema,
]);

const PerformanceTriggerSceneSchema = z
  .object({
    action: z.literal("trigger_scene"),
    scene_name: z.string(),
  })
  .strict();
const PerformanceTriggerClipSchema = z
  .object({
    action: z.literal("trigger_clip"),
    target: TargetRefSchema,
    clip_name: z.string(),
  })
  .strict();

export const PerformanceIntentSchema = z.union([
  PerformanceTriggerSceneSchema,
  PerformanceTriggerClipSchema,
]);

export const TimbreChangeSchema: z.ZodType<TimbreChange> = z
  .object({
    attribute: z.enum(timbreAttributes),
    amount: z.number().min(-1).max(1),
  })
  .strict();

const TimbreAdjustSchema = z
  .object({
    action: z.literal("adjust"),
    target: TargetRefSchema.optional(),
    attribute: z.enum(timbreAttributes),
    amount: z.number().min(-1).max(1),
    intensity: z.number().min(0).max(1).optional(),
    confidence: z.number().min(0).max(1).optional(),
    adjectives: z.array(z.string()).optional(),
  })
  .strict();

const TimbreAdjustManySchema = z
  .object({
    action: z.literal("adjust_many"),
    target: TargetRefSchema.optional(),
    changes: z.array(TimbreChangeSchema).min(1),
  })
  .strict();

export const TimbreIntentSchema = z.union([
  TimbreAdjustSchema,
  TimbreAdjustManySchema,
]);

const parameterValueSchema = z.union([z.string(), z.number()]);

const ParameterSetValueSchema = z
  .object({
    action: z.literal("set_value"),
    value: parameterValueSchema,
    target: TargetRefSchema.optional(),
  })
  .strict();

const ParameterSetSeriesSchema = z
  .object({
    action: z.literal("set_series"),
    series: z.array(parameterValueSchema).min(1),
    target: TargetRefSchema.optional(),
  })
  .strict();

const ParameterTransformSeriesSchema = z
  .object({
    action: z.literal("transform_series"),
    operation: z.enum(["invert", "retrograde", "rotate", "shuffle", "stretch", "compress"]),
    amount: z.number().optional(),
    target: TargetRefSchema.optional(),
  })
  .strict();

const ParameterMapSchema = z
  .object({
    action: z.literal("map"),
    source: z.string(),
    destination: z.string(),
    target: TargetRefSchema.optional(),
  })
  .strict();

export const ParameterSeriesIntentSchema = z.union([
  ParameterSetValueSchema,
  ParameterSetSeriesSchema,
  ParameterTransformSeriesSchema,
  ParameterMapSchema,
]);

export const PitchIntentSchema = ParameterSeriesIntentSchema;
export const DurationIntentSchema = ParameterSeriesIntentSchema;
export const DynamicsIntentSchema = ParameterSeriesIntentSchema;
export const ArticulationIntentSchema = ParameterSeriesIntentSchema;
export const InstrumentationIntentSchema = ParameterSeriesIntentSchema;
export const TimePointIntentSchema = ParameterSeriesIntentSchema;

const AnalysisSummarizeSchema = z
  .object({
    action: z.literal("summarize"),
    target: TargetRefSchema.optional(),
    detail: z.enum(["brief", "detailed"]).optional(),
  })
  .strict();

const AnalysisDescribeSchema = z
  .object({
    action: z.literal("describe"),
    target: TargetRefSchema.optional(),
    focus: z.string().optional(),
  })
  .strict();

const AnalysisQuerySchema = z
  .object({
    action: z.literal("query"),
    question: z.string(),
    target: TargetRefSchema.optional(),
    format: z.enum(["text", "json"]).optional(),
  })
  .strict();

const AnalysisListSchema = z
  .object({
    action: z.literal("list"),
    kind: z.enum(["tracks", "clips", "scenes", "devices", "notes", "automation"]),
    target: TargetRefSchema.optional(),
  })
  .strict();

export const AnalysisIntentSchema = z.union([
  AnalysisSummarizeSchema,
  AnalysisDescribeSchema,
  AnalysisQuerySchema,
  AnalysisListSchema,
]);

const parameterUnitValues = ["db", "hz", "ms", "%"] as const satisfies readonly ParameterUnit[];

export const ParametersTargetSchema: z.ZodType<ParametersTarget> = z
  .object({
    role: z.enum(roleValues).optional(),
    role_detail: z.string().optional(),
    track_name: z.string().optional(),
    track_id: z.string().optional(),
    index: z.number().int().nonnegative().optional(),
    device_name: z.string().optional(),
    device_index: z.number().int().nonnegative().optional(),
    parameter_name: z.string().optional(),
    parameter_index: z.number().int().nonnegative().optional(),
  })
  .strict()
  .refine((t) => t.parameter_name !== undefined || t.parameter_index !== undefined, {
    message: "target requires parameter_name or parameter_index",
  });

const parametersFields = {
  target: ParametersTargetSchema,
  amount: z.number(),
  unit: z.enum(parameterUnitValues).optional(),
};
const relativeParametersFields = {
  ...parametersFields,
  relative_steps: z.boolean().optional(),
};

const ParametersIncreaseSchema = z
  .object({ action: z.literal("increase"), ...relativeParametersFields })
  .strict();
const ParametersDecreaseSchema = z
  .object({ action: z.literal("decrease"), ...relativeParametersFields })
  .strict();
const ParametersSetSchema = z
  .object({ action: z.literal("set"), ...parametersFields })
  .strict();

export const ParametersIntentSchema = z.union([
  ParametersIncreaseSchema,
  ParametersDecreaseSchema,
  ParametersSetSchema,
]);

export const mixerControlValues = ["volume", "pan", "send"] as const;

const mixerSendFields = {
  send_index: z.number().int().nonnegative().optional(),
  send_name: z.string().optional(),
};
const mixerControlField = { control: z.enum(mixerControlValues) };

const MixerIncreaseSchema = z
  .object({
    action: z.literal("increase"),
    target: TargetRefSchema,
    ...mixerControlField,
    ...mixerSendFields,
    amount: z.number(),
  })
  .strict();
const MixerDecreaseSchema = z
  .object({
    action: z.literal("decrease"),
    target: TargetRefSchema,
    ...mixerControlField,
    ...mixerSendFields,
    amount: z.number(),
  })
  .strict();
const MixerSetSchema = z
  .object({
    action: z.literal("set"),
    target: TargetRefSchema,
    ...mixerControlField,
    ...mixerSendFields,
    display_value: z.number(),
  })
  .strict();

const MixerSetRoutingSchema = z
  .object({
    action: z.literal("set_routing"),
    target: TargetRefSchema,
    direction: z.enum(["input", "output"]),
    routing_name: z.string(),
    sub_routing_name: z.string().optional(),
  })
  .strict();

export const MixerIntentSchema = z.union([
  MixerIncreaseSchema,
  MixerDecreaseSchema,
  MixerSetSchema,
  MixerSetRoutingSchema,
]);

export const IntentSchema = z.discriminatedUnion("domain", [
  z.object({ domain: z.literal("transport"), intent: TransportIntentSchema }).strict(),
  z.object({ domain: z.literal("structure"), intent: StructureIntentSchema }).strict(),
  z.object({ domain: z.literal("music"), intent: MusicIntentSchema }).strict(),
  z.object({ domain: z.literal("harmony"), intent: HarmonyIntentSchema }).strict(),
  z.object({ domain: z.literal("rhythm"), intent: RhythmIntentSchema }).strict(),
  z.object({ domain: z.literal("performance"), intent: PerformanceIntentSchema }).strict(),
  z.object({ domain: z.literal("analysis"), intent: AnalysisIntentSchema }).strict(),
  z.object({ domain: z.literal("pitch"), intent: PitchIntentSchema }).strict(),
  z.object({ domain: z.literal("duration"), intent: DurationIntentSchema }).strict(),
  z.object({ domain: z.literal("dynamics"), intent: DynamicsIntentSchema }).strict(),
  z.object({ domain: z.literal("articulation"), intent: ArticulationIntentSchema }).strict(),
  z.object({ domain: z.literal("instrumentation"), intent: InstrumentationIntentSchema }).strict(),
  z.object({ domain: z.literal("time_point"), intent: TimePointIntentSchema }).strict(),
  z.object({ domain: z.literal("timbre"), intent: TimbreIntentSchema }).strict(),
  z.object({ domain: z.literal("parameters"), intent: ParametersIntentSchema }).strict(),
  z.object({ domain: z.literal("mixer"), intent: MixerIntentSchema }).strict(),
]);

export const IntentOrArraySchema = z.union([
  IntentSchema,
  z.array(IntentSchema),
]);

export const EnvelopeSchema = z.discriminatedUnion("domain", [
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("transport"),
      intent: TransportIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("structure"),
      intent: StructureIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("music"),
      intent: MusicIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("harmony"),
      intent: HarmonyIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("rhythm"),
      intent: RhythmIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("performance"),
      intent: PerformanceIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("analysis"),
      intent: AnalysisIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("pitch"),
      intent: PitchIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("duration"),
      intent: DurationIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("dynamics"),
      intent: DynamicsIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("articulation"),
      intent: ArticulationIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("instrumentation"),
      intent: InstrumentationIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("time_point"),
      intent: TimePointIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("timbre"),
      intent: TimbreIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("parameters"),
      intent: ParametersIntentSchema,
    })
    .strict(),
  z
    .object({
      version: z.literal("0.3"),
      id: z.string(),
      timestamp: z.number(),
      source: z.enum(sourceValues),
      domain: z.literal("mixer"),
      intent: MixerIntentSchema,
    })
    .strict(),
]);

export const EnvelopeOrArraySchema = z.union([
  EnvelopeSchema,
  z.array(EnvelopeSchema),
]);

export const MIPMessageSchema = z.union([
  IntentSchema,
  z.array(IntentSchema),
  EnvelopeSchema,
  z.array(EnvelopeSchema),
]);

export const isValidIntent = (input: unknown): boolean =>
  IntentOrArraySchema.safeParse(input).success;
