"use client"

import { useMemo, useState } from "react"
import { UserPlus } from "lucide-react"
import SectionCard from "@/components/account/section-card"
import SubmitButton from "@/components/form/submit-button"
import { DataTable } from "@/components/table-data/data-table"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useMarketers, useSetMarketerActive } from "@/hooks/admin/use-marketers"
import type { Marketer } from "@/types/admin/marketers"
import { marketerColumns } from "./columns"
import MarketerDialog from "./marketer-dialog"
import SignupsSheet from "./signups-sheet"

const DeactivateDialog = ({ marketer, onClose }: { marketer: Marketer | null, onClose: () => void }) => {
  const setActive = useSetMarketerActive()
  return (
    <Dialog open={marketer !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Deactivate {marketer?.name}?</DialogTitle>
          <DialogDescription>
            Nobody new can sign up with their code. The people they already signed up still count, and you can reactivate them any time.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={setActive.isPending}>
            Cancel
          </Button>
          <SubmitButton
            type="button"
            size="default"
            variant="destructive"
            pending={setActive.isPending}
            pendingText="Deactivating…"
            onClick={() => marketer && setActive.mutate({ id: marketer.id, active: false }, { onSuccess: onClose })}
          >
            Deactivate
          </SubmitButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** Field marketers, their codes and how many people signed up with each. Admins add and change them */
const MarketersPanel = ({ isAdmin }: { isAdmin: boolean }) => {
  const list = useMarketers()
  const { mutate: setActive } = useSetMarketerActive()
  const [editing, setEditing] = useState<Marketer | "new" | null>(null)
  const [deactivating, setDeactivating] = useState<Marketer | null>(null)
  const [viewing, setViewing] = useState<Marketer | null>(null)

  const columns = useMemo(
    () =>
      marketerColumns(
        setViewing,
        isAdmin
          ? { onEdit: setEditing, onDeactivate: setDeactivating, onReactivate: ({ id }) => setActive({ id, active: true }) }
          : undefined,
      ),
    [isAdmin, setActive],
  )

  return (
    <SectionCard
      title="Marketers"
      description={`People who sign up users in the field. Each has a referral code to give out.${isAdmin ? "" : " Only admins can add or change them."}`}
      action={
        isAdmin && (
          <Button size="sm" onClick={() => setEditing("new")}>
            <UserPlus data-icon="inline-start" />
            Add Marketer
          </Button>
        )
      }
    >
      <DataTable
        label="Marketers"
        columns={columns}
        data={list.data ?? []}
        getRowId={(row) => String(row.id)}
        isLoading={list.isPending}
        isRefreshing={list.isFetching && !list.isPending}
        error={list.error}
        onRetry={() => list.refetch()}
        isRetrying={list.isRefetching}
        skeletonRows={3}
        minWidthClassName="min-w-160"
        className="rounded-xl"
        emptyMessage="No marketers yet."
      />
      <MarketerDialog target={editing} usedAreas={(list.data ?? []).flatMap(({ areas }) => areas)} onClose={() => setEditing(null)} />
      <SignupsSheet marketer={viewing} onClose={() => setViewing(null)} />
      <DeactivateDialog marketer={deactivating} onClose={() => setDeactivating(null)} />
    </SectionCard>
  )
}

export default MarketersPanel
